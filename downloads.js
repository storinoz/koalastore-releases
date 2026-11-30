(() => {
  'use strict';
  const repository = 'https://github.com/storinoz/KoalaStore-releases';
  const endpoint = 'https://api.github.com/repos/storinoz/KoalaStore-releases/releases/latest';
  const button = document.getElementById('android-download');
  const version = document.getElementById('active-version');
  const status = document.getElementById('download-status');
  const retry = document.getElementById('retry');
  let loading = false;

  async function load() {
    if (loading) return;
    loading = true;
    retry.hidden = true;
    version.textContent = 'Consultando versão…';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(endpoint, { signal: controller.signal, headers: { Accept: 'application/vnd.github+json' } });
      if (!response.ok) throw new Error('Consulta indisponível.');
      const text = await response.text();
      if (text.length > 262144) throw new Error('Resposta inválida.');
      const release = JSON.parse(text);
      const match = /^v(\d+\.\d+\.\d+)$/.exec(release.tag_name);
      if (!match || release.draft || release.prerelease || !Array.isArray(release.assets)) throw new Error('Versão inválida.');
      const number = match[1];
      const filename = `KoalaStore-${number}.apk`;
      const apk = release.assets.find(asset => asset.name === filename);
      const expectedUrl = `${repository}/releases/download/v${number}/${filename}`;
      if (!apk || apk.browser_download_url !== expectedUrl || !Number.isSafeInteger(apk.size)
        || apk.size <= 0 || apk.size > 128 * 1024 * 1024) throw new Error('Arquivo inválido.');
      const size = (apk.size / (1024 * 1024)).toLocaleString('pt-BR', { maximumFractionDigits: 1 });
      button.href = expectedUrl;
      document.getElementById('download-label').textContent = 'Baixar para Android';
      document.getElementById('android-info').textContent = `Android 8.0 ou superior · APK · ${size} MB`;
      version.textContent = `Versão ${number}`;
      status.textContent = 'Uma instalação nova começa vazia, pronta para os seus cadastros.';
    } catch {
      button.href = `${repository}/releases/latest`;
      document.getElementById('download-label').textContent = 'Ver download no GitHub';
      document.getElementById('android-info').textContent = 'Android 8.0 ou superior · APK';
      version.textContent = 'Versão disponível no GitHub';
      status.textContent = 'A consulta está indisponível. O botão abre a última versão publicada.';
      retry.hidden = false;
    } finally {
      clearTimeout(timeout);
      loading = false;
    }
  }

  retry.addEventListener('click', load);
  load();
})();

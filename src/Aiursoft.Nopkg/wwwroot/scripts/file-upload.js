import Uploader from './uploader.js';

function initUploaders() {
    const containers = document.querySelectorAll('[data-file-upload]');
    containers.forEach(function (container) {
        if (container.dataset.uploaderInitialized === 'true') {
            return;
        }
        const fileInputEl = container.querySelector('input[type="file"]');
        const progressEl = container.querySelector('.progress');
        const progressbarEl = container.querySelector('.progress-bar');
        const addressInputEl = container.querySelector('input:not([type="file"])');
        if (!fileInputEl || !progressEl || !progressbarEl || !addressInputEl) {
            return;
        }

        container.dataset.uploaderInitialized = 'true';

        const l10n = container.querySelector('[data-upload-localization]')?.dataset || {};
        const sizeInMb = Number(container.dataset.sizeInMb || 0);
        const validExtensions = (container.dataset.validExtensions || '').split(' ').filter(Boolean);
        const uploadUrl = container.dataset.uploadUrl || '';

        new Uploader({
            fileInput: $(fileInputEl),
            progress: $(progressEl),
            progressbar: $(progressbarEl),
            addressInput: $(addressInputEl),
            sizeInMb: sizeInMb,
            validExtensions: validExtensions,
            uploadUrl: uploadUrl
        }).init({
            messages: {
                'default': l10n.msgDefault || 'Drag and drop a file here or click',
                'replace': l10n.msgReplace || 'Drag and drop or click to replace',
                'remove': l10n.msgRemove || 'Remove',
                'error': l10n.msgError || 'Ooops, something wrong happended.'
            },
            error: {
                'fileSize': l10n.errFileSize || 'The file size is too big ({{ value }} max).',
                'minWidth': l10n.errMinWidth || 'The image width is too small ({{ value }}px min).',
                'maxWidth': l10n.errMaxWidth || 'The image width is too big ({{ value }}px max).',
                'minHeight': l10n.errMinHeight || 'The image height is too small ({{ value }}px min).',
                'maxHeight': l10n.errMaxHeight || 'The image height is too big ({{ value }}px max).',
                'imageFormat': l10n.errImageFormat || 'The image format is not allowed ({{ value }} only).',
                'fileExtension': l10n.errFileExtension || 'The file is not allowed ({{ value }} only).'
            }
        });
    });
}

if (document.readyState === 'complete') {
    initUploaders();
} else {
    window.addEventListener('load', initUploaders);
}

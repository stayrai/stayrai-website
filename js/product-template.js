function fetchTemplate(templateName, targetElementId) {
    fetch(templateName)
        .then(response => response.text())
        .then(html => {
            const template = new DOMParser().parseFromString(html, 'text/html');
            const templateContent = template.getElementById(targetElementId).content;
            document.getElementById(targetElementId).appendChild(templateContent.cloneNode(true));
        });
}

document.addEventListener('DOMContentLoaded', function () {
    fetchTemplate('../product-template.html', 'headerTemplate');
    fetchTemplate('../product-template.html', 'footerTemplate');
});

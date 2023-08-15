

//this file is loade in syn (asyn=false) in the header of all product pages
//it loads all the script listed in product-head.html
// async function fetchHeadContent(headFileName) {
//   const response = await fetch(headFileName);
//   const html = await response.text();
//   const headContent = new DOMParser().parseFromString(html, 'text/html').head;
//   document.head.innerHTML += headContent.innerHTML;
// }
// (async function () {
//   await fetchHeadContent('product-head.html');
//   showBody();
// })();
// function showBody() {
//   document.body.style.display = 'block';
// }
const ContentAlignment = {
  LEFT: 'left',
  RIGHT: 'right'
};

function contentSectionTemplate(id, imgSrc, title, description, alignment = ContentAlignment.LEFT) {
  const isRightAligned = alignment === ContentAlignment.RIGHT;
  const justifyContentClass = isRightAligned ? 'justify-content-md-end justify-content-lg-end' : 'justify-content-md-center';
  const imgOrderClasses = isRightAligned ? 'order-xs-1 order-sm-1 order-md-2 order-lg-2' : '';
  const textOrderClasses = isRightAligned ? 'order-xs-2 order-sm-2 order-md-1 order-lg-1' : '';
  return `
      <div class="spots row ${justifyContentClass} mb-5">
        <div id="${id}" class="spot col-xs-12 col-md-5 col-lg-5 ${imgOrderClasses}">
          <img class="shape_ss lazyload" src="${imgSrc}" defer>
        </div>
        <div class="DescriptionDiv col-xs-12 col-md-5 col-lg-5 ${textOrderClasses}">
          <h3 class="TitleThree" id="${title}">${stringTranslations[title]['en-US']}</h3>
          <p class="DescriptionBody col-md-12 col-lg-12 p-0" id="${description}">${stringTranslations[description]['en-US']}</p>
        </div>
      </div><br /><br />`;
}

function headerTemplate(titleID, descriptionID, buttonID, buttonLink) {
  return `
    <div class="container-lg">
      <div class="header row justify-content-md-center">
        <div class="d-xs-none d-sm-none col-md-1 d-lg-none"></div>
        <div class="col-xs-12 col-md-6 col-lg-8 p-0">
          <div class="col-xs-12 col-md-10 col-lg-12 p-0">
            <h1 class="mainTitle" id="${titleID}">${stringTranslations[titleID]['en-US']}</h1>
            <p class="mainDescription col-xs-12 col-md-8 col-lg-10 mt-4 p-0" id="${descriptionID}">
              ${stringTranslations[descriptionID]['en-US']}
            </p>
          </div>
          <div class="downloadBtns">
            <a id="${buttonID}" class="btn btn-info btn-lg" href="${buttonLink}">
              ${stringTranslations[buttonID]['en-US']}</a>
          </div>
        </div>
      </div>
    </div>`;
}

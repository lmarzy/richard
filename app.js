const documentDateInput = document.querySelector("#documentDate");
const productForm = document.querySelector("#productForm");
const productTypeInput = document.querySelector("#productType");
const fieldContainer = document.querySelector("#fieldContainer");
const productList = document.querySelector("#productList");
const emptyState = document.querySelector("#emptyState");
const downloadButton = document.querySelector("#downloadDoc");
const downloadPdfButton = document.querySelector("#downloadPdf");
const printTitle = document.querySelector("#printTitle");
const saveDraftButton = document.querySelector("#saveDraft");
const loadDraftButton = document.querySelector("#loadDraft");
const clearListButton = document.querySelector("#clearList");
const draftFileInput = document.querySelector("#draftFile");
const draftStatus = document.querySelector("#draftStatus");

const productTypes = [
  {
    id: "metal-whiteboards",
    title: "Metal Whiteboards",
    fields: [
      {
        id: "size",
        label: "Size",
        type: "select",
        options: ["A5", "A4", "A3"],
      },
      {
        id: "description",
        label: "Description",
        type: "textarea",
        placeholder: "Enter the product description",
      },
      {
        id: "addOns",
        label: "Add Ons",
        type: "select",
        options: ["Command Strips", "Magnets", "Pen Only"],
      },
      {
        id: "postage",
        label: "Postage",
        type: "select",
        options: ["1st Class", "2nd Class"],
      },
    ],
  },
  {
    id: "metal-wallet-cards",
    title: "Metal Wallet Cards",
    fields: [
      {
        id: "description",
        label: "Description",
        type: "textarea",
        placeholder: "Enter the product description",
      },
      {
        id: "text",
        label: "Text",
        type: "textarea",
        placeholder: "Enter the text for the card",
      },
      {
        id: "cardColour",
        label: "Card Colour",
        type: "select",
        options: ["White"],
      },
      {
        id: "postage",
        label: "Postage",
        type: "select",
        options: ["1st Class", "2nd Class"],
      },
    ],
  },
  {
    id: "metal-keyrings",
    title: "Metal Keyrings",
    fields: [
      {
        id: "description",
        label: "Description",
        type: "textarea",
        placeholder: "Enter the product description",
      },
      {
        id: "text",
        label: "Text",
        type: "textarea",
        placeholder: "Enter the text for the keyring",
      },
      {
        id: "keyringColour",
        label: "Keyring Colour",
        type: "select",
        options: ["White", "Silver"],
      },
      {
        id: "postage",
        label: "Postage",
        type: "select",
        options: ["1st Class", "2nd Class"],
      },
    ],
  },
  {
    id: "metal-signs",
    title: "Metal Signs",
    fields: [
      {
        id: "size",
        label: "Size",
        type: "select",
        options: ["A5", "A4", "A3"],
      },
      {
        id: "description",
        label: "Description",
        type: "textarea",
        placeholder: "Enter the product description",
      },
      {
        id: "postage",
        label: "Postage",
        type: "select",
        options: ["1st Class", "2nd Class"],
      },
    ],
  },
  {
    id: "cushions",
    title: "Cushions",
    fields: [
      {
        id: "description",
        label: "Description",
        type: "textarea",
        placeholder: "Enter the product description",
      },
      {
        id: "innerIncluded",
        label: "Inner Included",
        type: "select",
        options: ["Yes", "No"],
      },
      {
        id: "postage",
        label: "Postage",
        type: "select",
        options: ["1st Class", "2nd Class"],
      },
    ],
  },
  {
    id: "ceramic-discs",
    title: "Ceramic Discs",
    fields: [
      {
        id: "description",
        label: "Description",
        type: "textarea",
        placeholder: "Enter the product description",
      },
      {
        id: "title",
        label: "Title",
        type: "text",
        placeholder: "Enter the disc title",
      },
      {
        id: "postage",
        label: "Postage",
        type: "select",
        options: ["1st Class", "2nd Class"],
      },
    ],
  },
  {
    id: "flags",
    title: "Flags",
    fields: [
      {
        id: "description",
        label: "Description",
        type: "textarea",
        placeholder: "Enter the product description",
      },
      {
        id: "postage",
        label: "Postage",
        type: "select",
        options: ["1st Class", "2nd Class"],
      },
    ],
  },
  {
    id: "christmas-sacks",
    title: "Christmas Sacks",
    fields: [
      {
        id: "description",
        label: "Description",
        type: "textarea",
        placeholder: "Enter the product description",
      },
      {
        id: "material",
        label: "Material",
        type: "select",
        options: ["Cotton", "Polyester Linen"],
      },
      {
        id: "name",
        label: "Name",
        type: "text",
        placeholder: "Enter the name",
      },
      {
        id: "postage",
        label: "Postage",
        type: "select",
        options: ["1st Class", "2nd Class"],
      },
    ],
  },
  {
    id: "advent-calendar",
    title: "Advent Calendar",
    fields: [
      {
        id: "description",
        label: "Description",
        type: "textarea",
        placeholder: "Enter the product description",
      },
      {
        id: "name",
        label: "Name",
        type: "text",
        placeholder: "Enter the name",
      },
      {
        id: "colour",
        label: "Colour",
        type: "select",
        options: ["Red", "Natural"],
      },
      {
        id: "postage",
        label: "Postage",
        type: "select",
        options: ["1st Class", "2nd Class"],
      },
    ],
  },
];

const customerFields = [
  {
    id: "customerName",
    label: "Customer Name",
    type: "text",
  },
  {
    id: "customerAddress",
    label: "Customer Address",
    type: "textarea",
  },
];

const products = [];
let editingProductId = null;
const submitProductButton = productForm.querySelector('button[type="submit"]');
const cancelEditButton = document.querySelector("#cancelEdit");

function finishEditing() {
  editingProductId = null;
  submitProductButton.textContent = "Add Product";
  productForm.querySelector("h2").textContent = "Add Product";
  cancelEditButton.hidden = true;
}

cancelEditButton.addEventListener("click", () => {
  finishEditing();
  renderSelectedProductFields();
});

documentDateInput.valueAsDate = new Date();
renderProductOptions();
renderSelectedProductFields();

productTypeInput.addEventListener("change", renderSelectedProductFields);

productForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const productType = getSelectedProductType();
  if (!productType) return;

  const quantityInput = document.querySelector("#quantity");
  if (!quantityInput.reportValidity()) return;

  const formProduct = {
    id: editingProductId || crypto.randomUUID(),
    productTypeId: productType.id,
    title: productType.title,
    quantity: Number(quantityInput.value),
    fields: productType.fields.map((field) => {
      const input = document.querySelector(`#${field.id}`);
      return {
        id: field.id,
        label: field.label,
        value: input.value.trim(),
      };
    }),
    customer: customerFields.map((field) => {
      const input = document.querySelector(`#${field.id}`);
      return {
        id: field.id,
        label: field.label,
        value: input.value.trim(),
      };
    }),
  };

  const editingIndex = products.findIndex((product) => product.id === editingProductId);
  if (editingIndex >= 0) {
    products[editingIndex] = formProduct;
  } else {
    products.push(formProduct);
  }
  finishEditing();
  resetProductFields(productType);
  resetCustomerFields();
  renderProducts();
});

downloadButton.addEventListener("click", () => {
  if (!products.length) return;

  const docxBlob = createDocx({
    date: documentDateInput.value,
    products,
  });
  downloadBlob(docxBlob, `DAILY-ORDER-FORM-${formatFilenameDate(documentDateInput.value)}.docx`);
});

downloadPdfButton.addEventListener("click", () => {
  if (!products.length) return;

  const date = documentDateInput.value;
  const filename = `DAILY-ORDER-FORM-${formatFilenameDate(date)}`;
  if (!window.jspdf?.jsPDF) {
    printTitle.textContent = date ? `Products for ${formatDate(date)}` : "Daily Products";
    const previousTitle = document.title;
    document.title = filename;
    try {
      window.print();
    } finally {
      document.title = previousTitle;
    }
    return;
  }

  const pdf = createPdf(date, products);
  downloadBlob(pdf.output("blob"), `${filename}.pdf`);
});

saveDraftButton.addEventListener("click", () => {
  if (!products.length) return;

  const draftBlob = new Blob([JSON.stringify(createDraft(), null, 2)], {
    type: "application/json",
  });
  downloadBlob(draftBlob, `DAILY-ORDER-FORM-${formatFilenameDate(documentDateInput.value)}.json`);
  setDraftStatus("Draft saved.");
});

loadDraftButton.addEventListener("click", () => {
  draftFileInput.click();
});

clearListButton.addEventListener("click", () => {
  if (!products.length) return;
  const shouldClear = window.confirm("Clear all products from the current list?");
  if (!shouldClear) return;

  products.splice(0, products.length);
  finishEditing();
  renderSelectedProductFields();
  renderProducts();
  setDraftStatus("Product list cleared.");
});

draftFileInput.addEventListener("change", async () => {
  const [file] = draftFileInput.files;
  if (!file) return;

  try {
    const draft = JSON.parse(await file.text());
    loadDraft(draft);
    setDraftStatus("Draft loaded.");
  } catch (error) {
    setDraftStatus("That draft could not be loaded. Please choose a valid draft file.", true);
  } finally {
    draftFileInput.value = "";
  }
});

function isLeadingField(field, productTypeId) {
  return field.id === "description" || (productTypeId === "christmas-sacks" && field.id === "name");
}

function leadingFields(fields, productTypeId) {
  return fields.filter((field) => isLeadingField(field, productTypeId))
    .sort((a, b) => (a.id === "description" ? -1 : b.id === "description" ? 1 : 0));
}

function renderProducts() {
  productList.innerHTML = "";
  emptyState.hidden = products.length > 0;
  downloadButton.disabled = products.length === 0;
  downloadPdfButton.disabled = products.length === 0;
  saveDraftButton.disabled = products.length === 0;
  clearListButton.disabled = products.length === 0;

  groupProductsByTitle(products).forEach((group) => {
    const groupItem = document.createElement("li");
    groupItem.className = "product-group";
    groupItem.innerHTML = `
      <h3>${escapeHtml(group.title)}</h3>
      <div class="group-items">
        ${group.customers.map((customerGroup) => `
          <section class="customer-group">
            <div class="customer-block">
              <strong>Customer</strong>
              <span>${formatPreviewAddress(customerGroup.customer)}</span>
            </div>
            <div class="customer-items">
              ${customerGroup.items.map((product, index) => `
                <article class="product-card">
                  <div class="product-card-header">
                    <span class="entry-label">Item ${index + 1}</span>
                    <div class="item-actions">
                      <button class="item-action edit-button" type="button" aria-label="Edit product" title="Edit product" data-id="${product.id}"><img src="assets/pencil.svg" alt="" width="18" height="18"></button>
                      <button class="item-action remove-button" type="button" aria-label="Remove product" title="Remove product" data-id="${product.id}"><img src="assets/x.svg" alt="" width="18" height="18"></button>
                    </div>
                  </div>
                  <div class="details">
                    ${leadingFields(product.fields, product.productTypeId).map((field) => `<div class="detail description-detail"><strong>${escapeHtml(field.label)}</strong><span>${escapeHtml(field.value)}</span></div>`).join("")}
                    <div class="detail">
                      <strong>Quantity</strong>
                      <span>${product.quantity ?? 1}</span>
                    </div>
                    ${product.fields.filter((field) => !isLeadingField(field, product.productTypeId)).map((field) => `
                      <div class="detail ${field.id === "description" ? "description-detail" : ""}">
                        <strong>${escapeHtml(field.label)}</strong>
                        <span>${escapeHtml(field.value)}</span>
                      </div>
                    `).join("")}
                  </div>
                </article>
              `).join("")}
            </div>
          </section>
        `).join("")}
      </div>
    `;
    productList.append(groupItem);
  });
}

function createDraft() {
  return {
    version: 1,
    date: documentDateInput.value,
    products,
  };
}

function loadDraft(draft) {
  const draftProducts = validateDraft(draft);
  documentDateInput.value = draft.date || "";
  products.splice(0, products.length, ...draftProducts);
  finishEditing();
  renderSelectedProductFields();
  renderProducts();
}

function validateDraft(draft) {
  if (!draft || typeof draft !== "object" || !Array.isArray(draft.products)) {
    throw new Error("Invalid draft format");
  }

  return draft.products.map((product) => {
    if (!product || typeof product !== "object") {
      throw new Error("Invalid product in draft");
    }

    const productType = productTypes.find((type) => type.id === product.productTypeId);
    if (!productType) {
      throw new Error("Unknown product type in draft");
    }

    const quantity = product.quantity ?? 1;
    if (!Number.isSafeInteger(quantity) || quantity < 1) {
      throw new Error("Invalid quantity in draft");
    }

    return {
      id: product.id || crypto.randomUUID(),
      productTypeId: productType.id,
      title: productType.title,
      quantity,
      fields: productType.fields.map((field) => {
        const draftField = Array.isArray(product.fields)
          ? product.fields.find((item) => item.id === field.id)
          : null;
        return {
          id: field.id,
          label: field.label,
          value: draftField?.value ? String(draftField.value) : "",
        };
      }),
      customer: customerFields.map((field) => {
        const draftField = Array.isArray(product.customer)
          ? product.customer.find((item) => item.id === field.id)
          : null;
        return {
          id: field.id,
          label: field.label,
          value: draftField?.value ? String(draftField.value) : "",
        };
      }),
    };
  });
}

function setDraftStatus(message, isError = false) {
  draftStatus.textContent = message;
  draftStatus.classList.toggle("is-error", isError);
}

function renderProductOptions() {
  productTypes.forEach((productType) => {
    const option = document.createElement("option");
    option.value = productType.id;
    option.textContent = productType.title;
    productTypeInput.append(option);
  });
}

function renderSelectedProductFields() {
  const productType = getSelectedProductType();
  fieldContainer.innerHTML = "";

  if (!productType) {
    fieldContainer.innerHTML = `<div class="field-placeholder">Choose a product to begin.</div>`;
    return;
  }

  const quantityLabel = document.createElement("label");
  quantityLabel.htmlFor = "quantity";
  quantityLabel.innerHTML = `<span>Quantity</span><input id="quantity" name="quantity" type="number" min="1" max="9007199254740991" step="1" value="1" required>`;
  leadingFields(productType.fields, productType.id).forEach((field) => {
    fieldContainer.append(createFieldControl(field));
  });
  fieldContainer.append(quantityLabel);

  productType.fields.filter((field) => !isLeadingField(field, productType.id)).forEach((field) => {
    fieldContainer.append(createFieldControl(field));
  });

  const customerSection = document.createElement("div");
  customerSection.className = "customer-fields";
  customerFields.forEach((field) => {
    customerSection.append(createFieldControl(field));
  });
  fieldContainer.append(customerSection);
}

function createFieldControl(field) {
  const label = document.createElement("label");
  label.setAttribute("for", field.id);
  label.innerHTML = `<span>${escapeHtml(field.label)}</span>`;

  if (field.type === "textarea") {
    const textarea = document.createElement("textarea");
    textarea.id = field.id;
    textarea.name = field.id;
    textarea.rows = field.id === "customerAddress" ? 4 : 5;
    textarea.required = true;
    textarea.placeholder = field.placeholder || "";
    label.append(textarea);
  }

  if (field.type === "select") {
    const select = document.createElement("select");
    select.id = field.id;
    select.name = field.id;
    select.required = true;
    select.append(new Option(`Choose ${field.label.toLowerCase()}`, ""));
    field.options.forEach((optionValue) => {
      select.append(new Option(optionValue, optionValue));
    });
    label.append(select);
  }

  if (field.type === "text") {
    const input = document.createElement("input");
    input.id = field.id;
    input.name = field.id;
    input.type = "text";
    input.required = true;
    input.placeholder = field.placeholder || "";
    label.append(input);
  }

  return label;
}

function getSelectedProductType() {
  return productTypes.find((productType) => productType.id === productTypeInput.value);
}

function resetProductFields(productType) {
  document.querySelector("#quantity").value = "1";
  productType.fields.forEach((field) => {
    const input = document.querySelector(`#${field.id}`);
    if (input) input.value = "";
  });
}

function resetCustomerFields() {
  customerFields.forEach((field) => {
    const input = document.querySelector(`#${field.id}`);
    if (input) input.value = "";
  });
}

function formatPreviewAddress(customer) {
  const name = customer.find((field) => field.id === "customerName")?.value || "";
  const address = customer.find((field) => field.id === "customerAddress")?.value || "";
  return escapeHtml([name, address].filter(Boolean).join("\n")).replaceAll("\n", "<br>");
}

function groupProductsByTitle(productItems) {
  const groups = [];
  productItems.forEach((product) => {
    let group = groups.find((existingGroup) => existingGroup.title === product.title);
    if (!group) {
      group = { title: product.title, customers: [] };
      groups.push(group);
    }

    const customerKey = getCustomerKey(product.customer);
    let customerGroup = group.customers.find((existingGroup) => existingGroup.key === customerKey);
    if (!customerGroup) {
      customerGroup = {
        key: customerKey,
        customer: product.customer,
        items: [],
      };
      group.customers.push(customerGroup);
    }

    customerGroup.items.push(product);
  });
  return groups;
}

function getCustomerKey(customer) {
  const name = customer.find((field) => field.id === "customerName")?.value || "";
  const address = customer.find((field) => field.id === "customerAddress")?.value || "";
  return `${normaliseCustomerText(name)}|${normaliseCustomerText(address)}`;
}

function normaliseCustomerText(value) {
  return value.trim().replace(/\s+/g, " ").toLowerCase();
}

productList.addEventListener("click", (event) => {
  const editButton = event.target.closest(".edit-button");
  if (editButton) {
    const product = products.find((item) => item.id === editButton.dataset.id);
    if (!product) return;
    editingProductId = product.id;
    productTypeInput.value = product.productTypeId;
    renderSelectedProductFields();
    document.querySelector("#quantity").value = product.quantity ?? 1;
    [...product.fields, ...product.customer].forEach((field) => {
      const input = document.getElementById(field.id);
      if (input) input.value = field.value;
    });
    submitProductButton.textContent = "Save Changes";
    productForm.querySelector("h2").textContent = "Edit Product";
    cancelEditButton.hidden = false;
    productForm.scrollIntoView({ behavior: "smooth", block: "start" });
    document.querySelector("#quantity").focus({ preventScroll: true });
    return;
  }
  const removeButton = event.target.closest(".remove-button");
  if (!removeButton) return;

  const index = products.findIndex((product) => product.id === removeButton.dataset.id);
  if (index >= 0) {
    if (products[index].id === editingProductId) {
      finishEditing();
      renderSelectedProductFields();
    }
    products.splice(index, 1);
    renderProducts();
  }
});

function createPdf(date, productItems) {
  const pdf = new window.jspdf.jsPDF({ unit: "mm", format: "a4", compress: true });
  const margin = 15;
  const width = pdf.internal.pageSize.getWidth() - margin * 2;
  const bottom = pdf.internal.pageSize.getHeight() - margin;
  let y = margin;

  function write(text, size = 11, bold = false) {
    const lineHeight = size * 0.45;
    pdf.setFont("helvetica", bold ? "bold" : "normal");
    pdf.setFontSize(size);
    for (const line of pdf.splitTextToSize(text, width)) {
      if (y + lineHeight > bottom) {
        pdf.addPage();
        y = margin;
      }
      pdf.text(line, margin, y, { baseline: "top" });
      y += lineHeight;
    }
  }

  write(date ? `Products for ${formatDate(date)}` : "Daily Products", 20, true);
  for (const group of groupProductsByTitle(productItems)) {
    y += 6;
    write(group.title, 15, true);
    for (const [index, { customer, items }] of group.customers.entries()) {
      if (index > 0) {
        if (y + 18 > bottom) {
          pdf.addPage();
          y = margin;
        } else {
          y += 3;
          pdf.setDrawColor(185, 185, 185);
          pdf.line(margin, y, margin + width, y);
          y += 3;
        }
      }
      y += 3;
      const addressLines = customerAddressLines(customer);
      if (addressLines.length) {
        write("Customer", 11, true);
        for (const line of addressLines) write(line);
        y += 2;
      }
      for (const product of items) {
        const leading = leadingFields(product.fields, product.productTypeId);
        const remaining = product.fields.filter((field) =>
          field.id !== "postage" && !isLeadingField(field, product.productTypeId));
        for (const field of leading) write(`${field.label}: ${field.value}`);
        write(`Quantity: ${product.quantity ?? 1}`);
        for (const field of remaining) write(`${field.label}: ${field.value}`);
        y += 2;
      }
      const postage = customerPostage(items);
      if (postage) write(`Postage: ${postage}`);
    }
  }
  return pdf;
}

function createDocx({ date, products }) {
  const prettyDate = formatDate(date);
  const documentXml = buildDocumentXml(prettyDate, products);
  const files = {
    "[Content_Types].xml": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`,
    "_rels/.rels": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`,
    "word/_rels/document.xml.rels": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"/>`,
    "word/styles.xml": buildStylesXml(),
    "word/document.xml": documentXml,
  };

  return new Blob([zipFiles(files)], {
    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  });
}

function buildDocumentXml(prettyDate, products) {
  const productBlocks = groupProductsByTitle(products).map((group) => `
    ${paragraph(group.title, "ProductTitle")}
    ${paragraph("", "ProductTitleGap")}
    ${group.customers.map((customerGroup, customerIndex) => `
      ${customerIndex > 0 ? paragraph("", "CustomerSeparator") : ""}
      ${customerGroup.items.map((product, productIndex) => `
        ${leadingFields(product.fields, product.productTypeId).map((field) => fieldParagraph(field.label, field.value)).join("")}
        ${fieldParagraph("Quantity", product.quantity ?? 1)}
        ${product.fields.filter((field) => field.id !== "postage" && !isLeadingField(field, product.productTypeId)).map((field) => fieldParagraph(field.label, field.value)).join("")}
        ${productIndex < customerGroup.items.length - 1 ? paragraph("", "ItemGap") : ""}
      `).join("")}
      ${postageParagraph(customerGroup.items)}
      ${paragraph("", "CustomerGap")}
      ${customerParagraphs(customerGroup.customer)}
      ${paragraph("", "Normal")}
    `).join("")}
  `).join("");

  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
  <w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${paragraph(`Products for ${prettyDate}`, "Title")}
    ${paragraph("", "TitleGap")}
    ${productBlocks}
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="720" w:footer="720" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`;
}

function paragraph(text, style) {
  const format = paragraphFormat(style);
  return `<w:p>
    <w:pPr>
      <w:pStyle w:val="${style}"/>
      ${format.paragraph}
    </w:pPr>
    <w:r>
      ${format.run}
      <w:t xml:space="preserve">${escapeXml(text)}</w:t>
    </w:r>
  </w:p>`;
}

function paragraphFormat(style) {
  const formats = {
    Title: {
      paragraph: `<w:spacing w:after="260"/>`,
      run: `<w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:b/><w:sz w:val="44"/><w:color w:val="465352"/></w:rPr>`,
    },
    TitleGap: {
      paragraph: `<w:spacing w:before="0" w:after="120"/>`,
      run: `<w:rPr><w:sz w:val="4"/></w:rPr>`,
    },
    ProductTitle: {
      paragraph: `<w:spacing w:before="120" w:after="180"/>`,
      run: `<w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:b/><w:sz w:val="34"/><w:color w:val="263031"/></w:rPr>`,
    },
    ProductTitleGap: {
      paragraph: `<w:spacing w:before="0" w:after="80"/>`,
      run: `<w:rPr><w:sz w:val="4"/></w:rPr>`,
    },
    CustomerGap: {
      paragraph: `<w:spacing w:before="120" w:after="160"/>`,
      run: `<w:rPr><w:sz w:val="4"/></w:rPr>`,
    },
    ItemGap: {
      paragraph: `<w:spacing w:before="80" w:after="140"/>`,
      run: `<w:rPr><w:sz w:val="4"/></w:rPr>`,
    },
    CustomerSeparator: {
      paragraph: `<w:spacing w:before="220" w:after="180"/><w:pBdr><w:bottom w:val="single" w:sz="8" w:space="1" w:color="B7C2C8"/></w:pBdr>`,
      run: `<w:rPr><w:sz w:val="4"/></w:rPr>`,
    },
    Customer: {
      paragraph: `<w:spacing w:after="80" w:line="276" w:lineRule="auto"/>`,
      run: `<w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:sz w:val="22"/></w:rPr>`,
    },
  };

  return formats[style] || { paragraph: "", run: "" };
}

function fieldParagraph(label, value) {
  return `<w:p>
    <w:pPr><w:pStyle w:val="Normal"/></w:pPr>
    <w:r><w:rPr><w:b/></w:rPr><w:t>${escapeXml(label)}: </w:t></w:r>
    <w:r><w:t xml:space="preserve">${escapeXml(value)}</w:t></w:r>
  </w:p>`;
}

function customerPostage(items) {
  const postageValues = items
    .map((item) => item.fields.find((field) => field.id === "postage")?.value || "")
    .filter(Boolean);
  return [...new Set(postageValues)].join(" / ");
}

function postageParagraph(items) {
  const postage = customerPostage(items);
  return postage ? fieldParagraph("Postage", postage) : "";
}

function customerAddressLines(customer) {
  const name = customer.find((field) => field.id === "customerName")?.value || "";
  const address = customer.find((field) => field.id === "customerAddress")?.value || "";
  return [name, ...address.split(/\r?\n/).map((line) => line.trim())].filter(Boolean);
}

function customerParagraphs(customer) {
  return customerAddressLines(customer).map((line) => paragraph(line, "Customer")).join("");
}

function buildStylesXml() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
    <w:name w:val="Normal"/>
    <w:qFormat/>
    <w:pPr><w:spacing w:after="160" w:line="276" w:lineRule="auto"/></w:pPr>
    <w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:sz w:val="22"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Title">
    <w:name w:val="Title"/>
    <w:qFormat/>
    <w:pPr><w:spacing w:after="260"/></w:pPr>
    <w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:b/><w:sz w:val="44"/><w:color w:val="465352"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="TitleGap">
    <w:name w:val="Title Gap"/>
    <w:qFormat/>
    <w:pPr><w:spacing w:after="120"/></w:pPr>
    <w:rPr><w:sz w:val="4"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="ProductTitle">
    <w:name w:val="Product Title"/>
    <w:qFormat/>
    <w:pPr><w:spacing w:before="120" w:after="180"/></w:pPr>
    <w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:b/><w:sz w:val="34"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="ProductTitleGap">
    <w:name w:val="Product Title Gap"/>
    <w:qFormat/>
    <w:pPr><w:spacing w:after="80"/></w:pPr>
    <w:rPr><w:sz w:val="4"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Customer">
    <w:name w:val="Customer"/>
    <w:qFormat/>
    <w:pPr><w:spacing w:after="80" w:line="276" w:lineRule="auto"/></w:pPr>
    <w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:sz w:val="22"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="CustomerGap">
    <w:name w:val="Customer Gap"/>
    <w:qFormat/>
    <w:pPr><w:spacing w:before="120" w:after="160"/></w:pPr>
    <w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:sz w:val="4"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="ItemGap">
    <w:name w:val="Item Gap"/>
    <w:qFormat/>
    <w:pPr><w:spacing w:before="80" w:after="140"/></w:pPr>
    <w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:sz w:val="4"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="CustomerSeparator">
    <w:name w:val="Customer Separator"/>
    <w:qFormat/>
    <w:pPr>
      <w:spacing w:before="220" w:after="180"/>
      <w:pBdr>
        <w:bottom w:val="single" w:sz="8" w:space="1" w:color="B7C2C8"/>
      </w:pBdr>
    </w:pPr>
    <w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:sz w:val="4"/></w:rPr>
  </w:style>
</w:styles>`;
}

function zipFiles(files) {
  const encoder = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  Object.entries(files).forEach(([name, content]) => {
    const nameBytes = encoder.encode(name);
    const contentBytes = encoder.encode(content);
    const crc = crc32(contentBytes);

    const localHeader = new Uint8Array(30 + nameBytes.length);
    const localView = new DataView(localHeader.buffer);
    localView.setUint32(0, 0x04034b50, true);
    localView.setUint16(4, 20, true);
    localView.setUint16(6, 0, true);
    localView.setUint16(8, 0, true);
    localView.setUint16(10, 0, true);
    localView.setUint16(12, 0, true);
    localView.setUint32(14, crc, true);
    localView.setUint32(18, contentBytes.length, true);
    localView.setUint32(22, contentBytes.length, true);
    localView.setUint16(26, nameBytes.length, true);
    localView.setUint16(28, 0, true);
    localHeader.set(nameBytes, 30);

    localParts.push(localHeader, contentBytes);

    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const centralView = new DataView(centralHeader.buffer);
    centralView.setUint32(0, 0x02014b50, true);
    centralView.setUint16(4, 20, true);
    centralView.setUint16(6, 20, true);
    centralView.setUint16(8, 0, true);
    centralView.setUint16(10, 0, true);
    centralView.setUint16(12, 0, true);
    centralView.setUint16(14, 0, true);
    centralView.setUint32(16, crc, true);
    centralView.setUint32(20, contentBytes.length, true);
    centralView.setUint32(24, contentBytes.length, true);
    centralView.setUint16(28, nameBytes.length, true);
    centralView.setUint16(30, 0, true);
    centralView.setUint16(32, 0, true);
    centralView.setUint16(34, 0, true);
    centralView.setUint16(36, 0, true);
    centralView.setUint32(38, 0, true);
    centralView.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);
    centralParts.push(centralHeader);

    offset += localHeader.length + contentBytes.length;
  });

  const centralSize = centralParts.reduce((sum, part) => sum + part.length, 0);
  const endRecord = new Uint8Array(22);
  const endView = new DataView(endRecord.buffer);
  endView.setUint32(0, 0x06054b50, true);
  endView.setUint16(8, Object.keys(files).length, true);
  endView.setUint16(10, Object.keys(files).length, true);
  endView.setUint32(12, centralSize, true);
  endView.setUint32(16, offset, true);

  return new Blob([...localParts, ...centralParts, endRecord]);
}

function crc32(bytes) {
  let crc = -1;
  for (let i = 0; i < bytes.length; i += 1) {
    crc = (crc >>> 8) ^ crcTable[(crc ^ bytes[i]) & 0xff];
  }
  return (crc ^ -1) >>> 0;
}

const crcTable = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i += 1) {
    let value = i;
    for (let j = 0; j < 8; j += 1) {
      value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
    }
    table[i] = value >>> 0;
  }
  return table;
})();

function formatDate(dateValue) {
  if (!dateValue) return "No date selected";
  const date = new Date(`${dateValue}T12:00:00`);
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function formatFilenameDate(dateValue) {
  const date = dateValue ? new Date(`${dateValue}T12:00:00`) : new Date();
  const day = new Intl.DateTimeFormat("en-GB", { day: "numeric" }).format(date);
  const month = new Intl.DateTimeFormat("en-GB", { month: "long" }).format(date);
  return `${day}-${month}`;
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

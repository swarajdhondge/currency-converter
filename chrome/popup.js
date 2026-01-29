const CURRENCIES = [
  { code: "AED", name: "UAE Dirham" },
  { code: "AFN", name: "Afghan Afghani" },
  { code: "ALL", name: "Albanian Lek" },
  { code: "AMD", name: "Armenian Dram" },
  { code: "ANG", name: "Netherlands Antillian Guilder" },
  { code: "AOA", name: "Angolan Kwanza" },
  { code: "ARS", name: "Argentine Peso" },
  { code: "AUD", name: "Australian Dollar" },
  { code: "AWG", name: "Aruban Florin" },
  { code: "AZN", name: "Azerbaijani Manat" },
  { code: "BAM", name: "Bosnia and Herzegovina Mark" },
  { code: "BBD", name: "Barbados Dollar" },
  { code: "BDT", name: "Bangladeshi Taka" },
  { code: "BGN", name: "Bulgarian Lev" },
  { code: "BHD", name: "Bahraini Dinar" },
  { code: "BIF", name: "Burundian Franc" },
  { code: "BMD", name: "Bermudian Dollar" },
  { code: "BND", name: "Brunei Dollar" },
  { code: "BOB", name: "Bolivian Boliviano" },
  { code: "BRL", name: "Brazilian Real" },
  { code: "BSD", name: "Bahamian Dollar" },
  { code: "BTN", name: "Bhutanese Ngultrum" },
  { code: "BWP", name: "Botswana Pula" },
  { code: "BYN", name: "Belarusian Ruble" },
  { code: "BZD", name: "Belize Dollar" },
  { code: "CAD", name: "Canadian Dollar" },
  { code: "CDF", name: "Congolese Franc" },
  { code: "CHF", name: "Swiss Franc" },
  { code: "CLP", name: "Chilean Peso" },
  { code: "CNY", name: "Chinese Renminbi" },
  { code: "COP", name: "Colombian Peso" },
  { code: "CRC", name: "Costa Rican Colon" },
  { code: "CUP", name: "Cuban Peso" },
  { code: "CVE", name: "Cape Verdean Escudo" },
  { code: "CZK", name: "Czech Koruna" },
  { code: "DJF", name: "Djiboutian Franc" },
  { code: "DKK", name: "Danish Krone" },
  { code: "DOP", name: "Dominican Peso" },
  { code: "DZD", name: "Algerian Dinar" },
  { code: "EGP", name: "Egyptian Pound" },
  { code: "ERN", name: "Eritrean Nakfa" },
  { code: "ETB", name: "Ethiopian Birr" },
  { code: "EUR", name: "Euro" },
  { code: "FJD", name: "Fiji Dollar" },
  { code: "FKP", name: "Falkland Islands Pound" },
  { code: "FOK", name: "Faroese Krona" },
  { code: "GBP", name: "British Pound" },
  { code: "GEL", name: "Georgian Lari" },
  { code: "GGP", name: "Guernsey Pound" },
  { code: "GHS", name: "Ghanaian Cedi" },
  { code: "GIP", name: "Gibraltar Pound" },
  { code: "GMD", name: "Gambian Dalasi" },
  { code: "GNF", name: "Guinean Franc" },
  { code: "GTQ", name: "Guatemalan Quetzal" },
  { code: "GYD", name: "Guyanese Dollar" },
  { code: "HKD", name: "Hong Kong Dollar" },
  { code: "HNL", name: "Honduran Lempira" },
  { code: "HRK", name: "Croatian Kuna" },
  { code: "HTG", name: "Haitian Gourde" },
  { code: "HUF", name: "Hungarian Forint" },
  { code: "IDR", name: "Indonesian Rupiah" },
  { code: "ILS", name: "Israeli New Shekel" },
  { code: "IMP", name: "Manx Pound" },
  { code: "INR", name: "Indian Rupee" },
  { code: "IQD", name: "Iraqi Dinar" },
  { code: "IRR", name: "Iranian Rial" },
  { code: "ISK", name: "Icelandic Krona" },
  { code: "JEP", name: "Jersey Pound" },
  { code: "JMD", name: "Jamaican Dollar" },
  { code: "JOD", name: "Jordanian Dinar" },
  { code: "JPY", name: "Japanese Yen" },
  { code: "KES", name: "Kenyan Shilling" },
  { code: "KGS", name: "Kyrgyzstani Som" },
  { code: "KHR", name: "Cambodian Riel" },
  { code: "KID", name: "Kiribati Dollar" },
  { code: "KMF", name: "Comorian Franc" },
  { code: "KRW", name: "South Korean Won" },
  { code: "KWD", name: "Kuwaiti Dinar" },
  { code: "KYD", name: "Cayman Islands Dollar" },
  { code: "KZT", name: "Kazakhstani Tenge" },
  { code: "LAK", name: "Lao Kip" },
  { code: "LBP", name: "Lebanese Pound" },
  { code: "LKR", name: "Sri Lanka Rupee" },
  { code: "LRD", name: "Liberian Dollar" },
  { code: "LSL", name: "Lesotho Loti" },
  { code: "LYD", name: "Libyan Dinar" },
  { code: "MAD", name: "Moroccan Dirham" },
  { code: "MDL", name: "Moldovan Leu" },
  { code: "MGA", name: "Malagasy Ariary" },
  { code: "MKD", name: "Macedonian Denar" },
  { code: "MMK", name: "Burmese Kyat" },
  { code: "MNT", name: "Mongolian Tugrik" },
  { code: "MOP", name: "Macanese Pataca" },
  { code: "MRU", name: "Mauritanian Ouguiya" },
  { code: "MUR", name: "Mauritian Rupee" },
  { code: "MVR", name: "Maldivian Rufiyaa" },
  { code: "MWK", name: "Malawian Kwacha" },
  { code: "MXN", name: "Mexican Peso" },
  { code: "MYR", name: "Malaysian Ringgit" },
  { code: "MZN", name: "Mozambican Metical" },
  { code: "NAD", name: "Namibian Dollar" },
  { code: "NGN", name: "Nigerian Naira" },
  { code: "NIO", name: "Nicaraguan Cordoba" },
  { code: "NOK", name: "Norwegian Krone" },
  { code: "NPR", name: "Nepalese Rupee" },
  { code: "NZD", name: "New Zealand Dollar" },
  { code: "OMR", name: "Omani Rial" },
  { code: "PAB", name: "Panamanian Balboa" },
  { code: "PEN", name: "Peruvian Sol" },
  { code: "PGK", name: "Papua New Guinean Kina" },
  { code: "PHP", name: "Philippine Peso" },
  { code: "PKR", name: "Pakistani Rupee" },
  { code: "PLN", name: "Polish Zloty" },
  { code: "PYG", name: "Paraguayan Guarani" },
  { code: "QAR", name: "Qatari Riyal" },
  { code: "RON", name: "Romanian Leu" },
  { code: "RSD", name: "Serbian Dinar" },
  { code: "RUB", name: "Russian Ruble" },
  { code: "RWF", name: "Rwandan Franc" },
  { code: "SAR", name: "Saudi Riyal" },
  { code: "SBD", name: "Solomon Islands Dollar" },
  { code: "SCR", name: "Seychellois Rupee" },
  { code: "SDG", name: "Sudanese Pound" },
  { code: "SEK", name: "Swedish Krona" },
  { code: "SGD", name: "Singapore Dollar" },
  { code: "SHP", name: "Saint Helena Pound" },
  { code: "SLE", name: "Sierra Leonean Leone" },
  { code: "SOS", name: "Somali Shilling" },
  { code: "SRD", name: "Surinamese Dollar" },
  { code: "SSP", name: "South Sudanese Pound" },
  { code: "STN", name: "Sao Tome and Principe Dobra" },
  { code: "SYP", name: "Syrian Pound" },
  { code: "SZL", name: "Eswatini Lilangeni" },
  { code: "THB", name: "Thai Baht" },
  { code: "TJS", name: "Tajikistani Somoni" },
  { code: "TMT", name: "Turkmenistan Manat" },
  { code: "TND", name: "Tunisian Dinar" },
  { code: "TOP", name: "Tongan Pa'anga" },
  { code: "TRY", name: "Turkish Lira" },
  { code: "TTD", name: "Trinidad and Tobago Dollar" },
  { code: "TVD", name: "Tuvaluan Dollar" },
  { code: "TWD", name: "New Taiwan Dollar" },
  { code: "TZS", name: "Tanzanian Shilling" },
  { code: "UAH", name: "Ukrainian Hryvnia" },
  { code: "UGX", name: "Ugandan Shilling" },
  { code: "USD", name: "United States Dollar" },
  { code: "UYU", name: "Uruguayan Peso" },
  { code: "UZS", name: "Uzbekistani Som" },
  { code: "VES", name: "Venezuelan Bolivar" },
  { code: "VND", name: "Vietnamese Dong" },
  { code: "VUV", name: "Vanuatu Vatu" },
  { code: "WST", name: "Samoan Tala" },
  { code: "XAF", name: "Central African CFA Franc" },
  { code: "XCD", name: "East Caribbean Dollar" },
  { code: "XDR", name: "Special Drawing Rights" },
  { code: "XOF", name: "West African CFA Franc" },
  { code: "XPF", name: "CFP Franc" },
  { code: "YER", name: "Yemeni Rial" },
  { code: "ZAR", name: "South African Rand" },
  { code: "ZMW", name: "Zambian Kwacha" },
  { code: "ZWL", name: "Zimbabwean Dollar" }
];

CURRENCIES.sort((a, b) => a.name.localeCompare(b.name));

const CACHE_DURATION = 24 * 60 * 60 * 1000;
const API_URL = "https://open.er-api.com/v6/latest/USD";
const MIN_ROWS = 2;
const MAX_ROWS = 10;

const storage = {
  get: function (key) {
    return new Promise((resolve) => {
      if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
        chrome.storage.local.get(key, (result) => resolve(result[key] || null));
      } else {
        try {
          const val = localStorage.getItem(key);
          resolve(val ? JSON.parse(val) : null);
        } catch (e) {
          resolve(null);
        }
      }
    });
  },
  set: function (key, value) {
    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({ [key]: value });
    } else {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (e) { /* ignore */ }
    }
  }
};

let rates = null;
let sourceIndex = 0;
let debounceTimer = null;

const converter = document.getElementById("converter");
const addBtn = document.getElementById("addBtn");
const removeBtn = document.getElementById("removeBtn");
const errorDiv = document.getElementById("error");

function buildSelectOptions() {
  const fragment = document.createDocumentFragment();
  for (const c of CURRENCIES) {
    const opt = document.createElement("option");
    opt.value = c.code;
    opt.textContent = c.name;
    fragment.appendChild(opt);
  }
  return fragment;
}

function createRow(currencyCode) {
  const row = document.createElement("div");
  row.className = "currency-row";

  const input = document.createElement("input");
  input.type = "text";
  input.inputMode = "decimal";
  input.placeholder = "0";

  const select = document.createElement("select");
  select.appendChild(buildSelectOptions());
  if (currencyCode) {
    select.value = currencyCode;
  }

  input.addEventListener("input", function () {
    const idx = getRowIndex(row);
    sourceIndex = idx;
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      recalculate();
      saveState();
    }, 150);
  });

  select.addEventListener("change", function () {
    recalculate();
    saveState();
  });

  row.appendChild(input);
  row.appendChild(select);
  return row;
}

function getRowIndex(row) {
  const rows = converter.querySelectorAll(".currency-row");
  for (let i = 0; i < rows.length; i++) {
    if (rows[i] === row) return i;
  }
  return 0;
}

function getRows() {
  return converter.querySelectorAll(".currency-row");
}

function recalculate() {
  if (!rates) return;

  const rows = getRows();
  if (rows.length === 0) return;

  const srcRow = rows[sourceIndex];
  if (!srcRow) return;

  const srcInput = srcRow.querySelector("input");
  const srcSelect = srcRow.querySelector("select");
  const srcAmount = parseFloat(srcInput.value);
  const srcCurrency = srcSelect.value;

  if (isNaN(srcAmount) || srcAmount === 0) {
    for (let i = 0; i < rows.length; i++) {
      if (i !== sourceIndex) {
        rows[i].querySelector("input").value = "";
      }
    }
    return;
  }

  const srcRate = rates[srcCurrency];
  if (!srcRate) return;

  for (let i = 0; i < rows.length; i++) {
    if (i === sourceIndex) continue;
    const tgtSelect = rows[i].querySelector("select");
    const tgtInput = rows[i].querySelector("input");
    const tgtCurrency = tgtSelect.value;
    const tgtRate = rates[tgtCurrency];
    if (!tgtRate) continue;

    const converted = srcAmount * (tgtRate / srcRate);
    tgtInput.value = formatNumber(converted);
  }
}

function formatNumber(num) {
  if (num >= 1000) {
    return num.toFixed(2);
  } else if (num >= 1) {
    return num.toFixed(4);
  } else {
    return num.toFixed(6);
  }
}

function updateRemoveButton() {
  const rows = getRows();
  removeBtn.disabled = rows.length <= MIN_ROWS;
}

function getNextUnusedCurrency() {
  const rows = getRows();
  const used = new Set();
  for (const row of rows) {
    used.add(row.querySelector("select").value);
  }
  for (const c of CURRENCIES) {
    if (!used.has(c.code)) return c.code;
  }
  return CURRENCIES[0].code;
}

addBtn.addEventListener("click", function () {
  const rows = getRows();
  if (rows.length >= MAX_ROWS) return;

  const currency = getNextUnusedCurrency();
  const row = createRow(currency);
  converter.appendChild(row);

  recalculate();
  updateRemoveButton();
  saveState();
});

removeBtn.addEventListener("click", function () {
  const rows = getRows();
  if (rows.length <= MIN_ROWS) return;

  const lastRow = rows[rows.length - 1];
  lastRow.remove();

  if (sourceIndex >= rows.length - 1) {
    sourceIndex = 0;
  }

  recalculate();
  updateRemoveButton();
  saveState();
});

function saveState() {
  const rows = getRows();
  const state = {
    rows: [],
    sourceIndex: sourceIndex
  };

  for (let i = 0; i < rows.length; i++) {
    const input = rows[i].querySelector("input");
    const select = rows[i].querySelector("select");
    state.rows.push({
      currency: select.value,
      amount: input.value
    });
  }

  storage.set("converterState", state);
}

async function loadState() {
  return storage.get("converterState");
}

async function fetchRates() {
  const cached = await storage.get("ratesCache");

  if (cached && cached.rates && (Date.now() - cached.timestamp) < CACHE_DURATION) {
    rates = cached.rates;
    errorDiv.textContent = "";
    return;
  }

  try {
    const response = await fetch(API_URL);
    const data = await response.json();

    if (data.result !== "success" || !data.rates) {
      throw new Error("Invalid API response");
    }

    rates = data.rates;
    storage.set("ratesCache", {
      rates: data.rates,
      timestamp: Date.now()
    });
    errorDiv.textContent = "";
  } catch (e) {
    if (cached && cached.rates) {
      rates = cached.rates;
      errorDiv.textContent = "Using cached rates (offline)";
    } else {
      errorDiv.textContent = "Unable to fetch exchange rates";
    }
  }
}

async function init() {
  await fetchRates();

  const state = await loadState();

  if (state && state.rows && state.rows.length >= MIN_ROWS) {
    sourceIndex = state.sourceIndex || 0;
    for (const rowData of state.rows) {
      const row = createRow(rowData.currency);
      converter.appendChild(row);
      if (rowData.amount) {
        row.querySelector("input").value = rowData.amount;
      }
    }
  } else {
    const row1 = createRow("USD");
    const row2 = createRow("EUR");
    converter.appendChild(row1);
    converter.appendChild(row2);
    sourceIndex = 0;
  }

  updateRemoveButton();
  recalculate();
}

init();

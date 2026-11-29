---
title: "Tata Steel BRSR Core Case Study: Turning a Statutory Filing into an Auditable Calculator Workspace"
slug: "tata-steel-brsr-core-reporting-case-study"
description: "A complete step-by-step walkthrough converting Tata Steel Limited's FY 2025-26 BRSR report into a reproducible calculator workspace, verifying Scope 1-2 emissions, water balances, and intensity metrics."
author: "Biswajit Roy"
publishDate: "2026-10-18"
readTime: "12 min read"
category: "Case Study & BRSR"
keywords: "Tata Steel BRSR, BRSR Core case study, SEBI ESG reporting walkthrough, steel carbon accounting, water balance reconciliation, auditable ESG workspace"
---

# Tata Steel BRSR Core Case Study: Turning a Statutory Filing into an Auditable Calculator Workspace

How does an enterprise sustainability team take a complex, 200-page statutory filing and verify every single metric, arithmetic conversion, and mass balance?

In this case study, we turn **Tata Steel Limited's FY 2025-26 Business Responsibility and Sustainability Report (BRSR)** into a reproducible, auditable workspace using the **[Carbon ESG Calculator](/calculator)**. We explain every imported figure, mathematical conversion, calculated intensity ratio, and deliberate blank.

> **Download Workspace Assets:**
> * **[Download Tata Steel FY 2025-26 JSON Workspace](/case-studies/TATA_STEEL_2025-26_BRSR_PROJECT.json)**
> * **[Open the Carbon ESG Online Calculator](/calculator)**
>
> *Note: This is a worked example demonstrating calculator arithmetic and boundary discipline, not a formal assurance opinion. In the source report, Price Waterhouse & Co Chartered Accountants LLP performed reasonable assurance over specified FY 2025-26 standalone BRSR Core indicators.*

---

## 1. How to Load the Case in the Calculator

1. Open the **[Carbon ESG Calculator](/calculator)**, choose **Go to workspace**, and select **BRSR**.
2. Open **Global Dashboard** and click **Load JSON** (beside **Export PDF**).
3. Select the downloaded [`TATA_STEEL_2025-26_BRSR_PROJECT.json`](/case-studies/TATA_STEEL_2025-26_BRSR_PROJECT.json) file.
4. Confirm the active workspace is **Tata Steel FY 2025-26 BRSR Core Case Study** and the reporting year is set to **2026**.
5. Explore the calculation tabs, then return to **Global Dashboard** and select **Run Validation**.

*Note: Importing creates a clean, dedicated workspace in your browser without overwriting your existing data.*

---

## 2. Why the Standalone Boundary is Used

Tata Steel's annual report presents indicators for both **Tata Steel Standalone** (Indian steelmaking operations) and **Tata Steel Consolidated** (including European subsidiaries). 

Our workspace consistently uses the **FY 2025-26 Standalone** column because that is the exact boundary over which statutory reasonable assurance was performed for BRSR Core indicators. 

> **Important Assurance Principle:** Mixing a consolidated numerator (e.g., global emissions) with a standalone denominator (Indian turnover) produces an apparently precise but fundamentally invalid ratio.

The shared operational revenue denominator is the reported standalone total revenue of **₹1,39,720.22 crore** (printed p. 142 / PDF p. 6):

$$\text{Revenue} = ₹1,39,720.22 \text{ crore} \times ₹10,000,000 \text{ per crore} = ₹1,397,202,200,000$$

---

## 3. Greenhouse Gas (GHG) Footprint

* **Source:** Principle 6, Essential Indicator 7 (printed p. 184 / PDF p. 48).

| Input Metric | Report Value | Entered Calculator Value |
|---|---:|---:|
| **Scope 1 (Direct)** | 64 million tCO2e | 64,000,000 tCO2e |
| **Scope 2 (Location-based)** | 5 million tCO2e | 5,000,000 tCO2e |

In the calculator, each row uses a custom factor of `1 tCO2e per entered unit`. This is a direct unit conversion, not an emission-factor estimate:

$$\text{Total GHG} = 64,000,000 + 5,000,000 = 69,000,000 \text{ tCO}_2\text{e}$$

$$\text{GHG Intensity} = \frac{69,000,000}{₹1,397,202,200,000} = 0.0000493844 \text{ tCO}_2\text{e}/₹$$

Scaling this value by one million for the dashboard comparison chart:

$$0.0000493844 \times 1,000,000 = 49.3844 \text{ tCO}_2\text{e}/₹\text{ million}$$

In the report's units, this corresponds to **0.000493844 million tCO2e / ₹ crore**, which rounds exactly to the published **0.0005**.

---

## 4. Water Footprint & Mass-Balance Reconciliation

* **Sources:** Principle 6, Essential Indicators 3 and 4 (printed pp. 182-183 / PDF pp. 46-47).

One million litres equals 1,000 kilolitres (kL). The reported withdrawal breakdown is:

| Water Source | Disclosed Million Litres | Imported Kilolitres (kL) |
|---|---:|---:|
| Surface Water | 66,296 | 66,296,000 |
| Groundwater | 10,250 | 10,250,000 |
| Third-Party Water | 18,539 | 18,539,000 |
| Others | 15,538 | 15,538,000 |
| **Total Water Withdrawal** | **110,623** | **110,623,000** |

Discharge is reported as $11,337 + 231 = 11,568 \text{ million litres}$, entered as **11,568,000 kL**.

The calculator evaluates the mass balance:

$$\text{Water Consumed} = \text{Withdrawal} - \text{Discharge} = 110,623,000 - 11,568,000 = 99,055,000 \text{ kL}$$

$$\text{Water Intensity} = \frac{99,055,000}{₹1,397,202,200,000} = 0.0000708953 \text{ kL}/₹$$

This rounds to the published figure of **0.000071 kL/₹**. The reported withdrawal, discharge, and consumption share one boundary and unit, confirming complete mathematical reconciliation.

---

## 5. Energy Footprint & Renewable Share

* **Source:** Principle 6, Essential Indicator 1 (printed p. 181 / PDF p. 45). The case uses the secondary-energy figures:

| Energy Type | Disclosed Value (PJ) | Converted Imported Value (GJ) |
|---|---:|---:|
| Renewable Energy | 1.51 PJ | 1,510,000 GJ |
| Non-Renewable Energy | 622.30 PJ | 622,300,000 GJ |

$$\text{Total Energy} = 1,510,000 + 622,300,000 = 623,810,000 \text{ GJ}$$

$$\text{Renewable Share} = \frac{1,510,000}{623,810,000} \times 100 = 0.24206\% \approx 0.24\%$$

$$\text{Energy Intensity} = \frac{623,810,000 \text{ GJ}}{₹1,397,202,200,000} = 0.000446471 \text{ GJ}/₹ = 446.471 \text{ GJ}/₹\text{ million}$$

In report units: **0.00446471 PJ / ₹ crore**, rounding precisely to published **0.0045**.

---

## 6. Waste Management: Surfacing Legacy Stock

* **Source:** Principle 6, Essential Indicator 9 (printed p. 185 / PDF p. 49).

| Waste Category | Imported Metric Tonnes |
|---|---:|
| Waste Generated | 18,782,249 |
| Waste Recycled / Reused / Recovered | 18,842,244 |
| Waste Disposed | 21,909 |

Notice an intriguing physical anomaly: **Recovered + Disposed waste exceeds generated waste**:

$$18,842,244 + 21,909 - 18,782,249 = 81,904 \text{ tonnes above current-year generation}$$

The report clarifies that legacy slag and tailings stock from prior financial years were processed during FY 2025-26. 

The Carbon ESG Calculator **intentionally flags both the recovery percentage and period-flow reconciliation** with an alert. A proper reporting workflow should never artificially manipulate recovery numbers to force a mathematical zero balance; instead, it should document an opening-stock bridge while preserving reported facts.

---

## 7. Employee Well-being, Safety & Gender Diversity

### Employee Well-being Spend
* **Source:** Principle 3, Essential Indicator 1(c) (printed p. 162).
* Reported as `0.19%` of total revenue.
* The workspace uses the implied rupee amount:
  $$\text{Spend} = ₹1,397,202,200,000 \times \frac{0.19}{100} = ₹2,654,684,180$$
* Under BRSR Core, the denominator is strictly Total Revenue, not employee-benefit expense.

### Lost Time Injury Frequency Rate (LTIFR)
* Tata Steel reports standalone LTIFR of **0.49** for employees and **0.36** for workers.
* The statutory formula requires:
  $$\text{LTIFR} = \frac{\text{Lost-Time Injuries}}{\text{Hours Worked}} \times 1,000,000$$
* Because raw injury counts and working hours were not itemized in the BRSR table, **these fields remain blank by design**. Fabricating an arbitrary numerator to show a number is audit-violating.

### Gender Wage Parity & POSH
* **Gross wages paid to females:** Disclosed as **7%** of total wages.
* **POSH Complaints:** **33** complaints filed.
* The JSON models this with a ratio-equivalent pair `7 / 100`, fully flagged in the `ratioEquivalentInputs` block.

---

## 8. Summary of Calculator Dashboard Outputs

After loading [`TATA_STEEL_2025-26_BRSR_PROJECT.json`](/case-studies/TATA_STEEL_2025-26_BRSR_PROJECT.json) into the [Carbon ESG Calculator](/calculator), the FY 2026 workspace produces the following verified results:

| Dashboard Indicator | Reconciled Value | Source Match |
|---|---:|:---:|
| **Total GHG Footprint** | 69,000,000 tCO2e | Exact |
| **GHG Intensity** | 0.00004938 tCO2e/₹ | Exact (0.0005 in report) |
| **Water Consumed** | 99,055,000 kL | Exact |
| **Water Intensity** | 0.00007090 kL/₹ | Exact (0.000071 in report) |
| **Total Energy** | 623,810,000 GJ | Exact |
| **Renewable Energy Share** | 0.24% | Exact |
| **Energy Intensity** | 0.00044647 GJ/₹ | Exact (0.0045 in report) |
| **Waste Intensity** | 0.00001344 tonnes/₹ | Exact (0.000013 in report) |
| **Well-Being Spend** | 0.19% of revenue | Exact |
| **Female Wage Share** | 7.00% | Exact |
| **MSME Procurement Share** | 11.00% | Exact |
| **Days Payable Outstanding (DPO)** | 94 days | Exact |
| **Top-Ten Dealer Share** | 29.00% | Exact |
| **Related-Party Purchases** | 39.00% | Exact |

Selecting **Run Validation** flags only the documented legacy-stock waste balance exception; every other calculation resolves cleanly.

---

## Conclusion & Practical Takeaways

This case study proves the value of standardized validation in corporate ESG reporting:
1. **Never conflate boundaries:** Maintain standalone and consolidated datasets separately.
2. **Standardize unit conversions:** Establish explicit multipliers before calculation.
3. **Leave unavailable data blank:** A blank indicates absence of evidence; a zero is a measured fact.
4. **Reconcile stocks and flows transparently:** Document legacy inventory rather than forcing artificial math.

*Ready to test your own company's disclosures? [Launch the Carbon ESG Calculator](/calculator) or explore our [on-device Carbon Engine](/products/carbon-engine) for automated document extraction.*


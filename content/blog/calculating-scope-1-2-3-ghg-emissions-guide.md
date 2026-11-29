---
title: "How to Calculate Scope 1, Scope 2, and Scope 3 GHG Emissions for Statutory Reporting"
slug: "calculating-scope-1-2-3-ghg-emissions-guide"
description: "A comprehensive, formula-driven guide to calculating corporate greenhouse gas emissions under the GHG Protocol and SEBI BRSR guidelines, with India-specific emission factors."
author: "Biswajit Roy"
publishDate: "2026-10-22"
readTime: "10 min read"
category: "Carbon Accounting"
keywords: "Scope 1 emissions, Scope 2 emissions, Scope 3 calculation, GHG protocol India, CEA grid emission factor, carbon accounting formulas, BRSR greenhouse gas"
---

# How to Calculate Scope 1, Scope 2, and Scope 3 GHG Emissions for Statutory Reporting

Accurate corporate carbon accounting is the cornerstone of statutory ESG reporting. Under the **GHG Protocol Corporate Standard** and **SEBI BRSR Principle 6 (Environment)**, companies must quantify and disclose their carbon footprint broken down by Scope 1 (Direct), Scope 2 (Indirect from purchased energy), and emerging Scope 3 (Value Chain) categories.

In this practical guide, we cover the exact mathematical formulas, India-specific emission factor sources, and standard validation rules needed to produce auditable carbon accounting figures.

---

## The Fundamental Greenhouse Gas Equation

Across all scopes, greenhouse gas emissions are calculated using the basic formula:

$$\text{Emissions } (t\text{CO}_2\text{e}) = \text{Activity Data} \times \text{Emission Factor} \times \text{GWP}$$

Where:
* **Activity Data:** The quantitative measure of an activity resulting in emissions (e.g., liters of diesel, standard cubic meters of natural gas, kilowatt-hours of grid electricity).
* **Emission Factor:** The average emission rate of a given GHG relative to units of activity.
* **Global Warming Potential (GWP):** The 100-year warming effect of a gas relative to CO2 (typically referenced from IPCC AR5 or AR6).

---

## 1. Scope 1: Direct Emissions Calculation

Scope 1 emissions encompass all direct greenhouse gas emissions from sources that are owned or controlled by the company:

### A. Stationary Combustion (Boilers, Furnaces, Heaters, Generators)
* **Activity Data:** Fuel consumed (Metric tonnes, Liters, or standard cubic meters).
* **Formula:**
  $$\text{Emissions} = \text{Fuel Consumed} \times \text{Net Calorific Value (NCV)} \times \text{Carbon Content} \times \text{Oxidation Factor} \times \frac{44}{12}$$
* **Standard Emission Factors:**
  - Diesel: $\approx 2.68 \text{ kg CO}_2\text{e} / \text{liter}$
  - Heavy Fuel Oil (Furnace Oil): $\approx 3.12 \text{ kg CO}_2\text{e} / \text{kg}$
  - Natural Gas: $\approx 1.88 \text{ kg CO}_2\text{e} / \text{Sm}^3$
  - Indian Non-Coking Coal: $\approx 1.60 \text{--} 1.95 \text{ t CO}_2 / \text{tonne}$ (depending on gross calorific value).

### B. Mobile Combustion (Company-Owned Fleet)
* Fuel consumed by company-owned trucks, cars, and material handling equipment.
* Petrol / Gasoline: $\approx 2.31 \text{ kg CO}_2\text{e} / \text{liter}$
* High-Speed Diesel: $\approx 2.68 \text{ kg CO}_2\text{e} / \text{liter}$

### C. Fugitive Emissions (Refrigerants & HVAC)
* Leaks from chillers, air conditioners, and fire suppression systems:
  $$\text{Fugitive Emissions} = (\text{Refrigerant Charged} - \text{Refrigerant Recovered}) \times \text{GWP}$$
* Common GWPs:
  - R-134a: $1,430 \times \text{CO}_2$
  - R-410A: $2,088 \times \text{CO}_2$

---

## 2. Scope 2: Indirect Emissions from Purchased Energy

Scope 2 accounts for greenhouse gas emissions from the generation of purchased electricity, steam, heating, and cooling consumed by the organization.

Under the GHG Protocol Scope 2 Guidance, organizations must report using two dual methods:

### Method A: Location-Based (Grid Average)
Reflects the average emissions intensity of the electrical grid where the consumption occurs.
$$\text{Scope 2 (Location)} = \text{Purchased Grid Electricity (MWh)} \times \text{Grid Emission Factor } (t\text{CO}_2/\text{MWh})$$

* **India Grid Emission Factor (CEA Database Ver. 19/20):**
  - India National Weighted Average (including renewable energy sources / combined margin context): typically around $0.71\text{--}0.73 \text{ t CO}_2 / \text{MWh}$ ($710\text{--}730 \text{ g CO}_2 / \text{kWh}$). Always verify the reporting-year CEA Baseline Database value before final filing.

### Method B: Market-Based (Contractual Instruments)
Reflects emissions from electricity that organizations have purposefully chosen:
* Power Purchase Agreements (PPAs) with dedicated solar/wind plants: $0.00 \text{ t CO}_2 / \text{MWh}$ (if Energy Attribute Certificates / RECs are retained).
* Renewable Energy Certificates (RECs) retired on registry.
* Residual grid mix applied for uncontracted electricity.

---

## 3. Scope 3: Value Chain Emissions

Scope 3 includes all other indirect emissions throughout the reporting company's value chain, divided into **15 distinct categories**:

### Upstream Categories
1. **Purchased Goods and Services:** Cradle-to-gate emissions of materials, steel, cement, chemicals, IT services.
2. **Capital Goods:** Equipment, plant machinery, vehicles purchased.
3. **Fuel- and Energy-Related Activities:** Well-to-tank (WTT) extraction, refining, and transmission losses.
4. **Upstream Transportation and Distribution:** Third-party freight shipping inbound.
5. **Waste Generated in Operations:** Commercial and industrial disposal emissions.
6. **Business Travel:** Commercial flights, train travel, hotel stays.
7. **Employee Commuting:** Work-from-home energy vs. daily travel.
8. **Upstream Leased Assets:** Assets operated by the reporting entity.

### Downstream Categories
9. **Downstream Transportation & Distribution:** Outbound logistics to customers.
10. **Processing of Sold Products:** Subsequent manufacturing by B2B buyers.
11. **Use of Sold Products:** Direct energy consumption of electrical appliances, vehicles.
12. **End-of-Life Treatment:** Post-consumer disposal and recycling of sold products.
13. **Downstream Leased Assets:** Company-owned real estate leased to tenants.
14. **Franchises:** Operations of independent franchisees.
15. **Investments:** Financed emissions (crucial for banks, NBFCs, private equity).

---

## 4. Normalization & Intensity Metrics

Raw tonnages of carbon emissions do not provide meaningful comparison across companies of different sizes. SEBI BRSR and GRI standards require **Intensity Ratios**:

$$\text{Emissions Intensity} = \frac{\text{Scope 1} + \text{Scope 2 Emissions } (t\text{CO}_2\text{e})}{\text{Turnover in Rupee Crore (or Million USD)}}$$

Physical intensity can also be calculated per unit of production (e.g., $t\text{CO}_2\text{e} / \text{tonne of crude steel}$).

---

## 5. Audit Traps & How to Avoid Them

When statutory assurance providers audit carbon figures, they look for common inconsistencies:

1. **Incorrect Unit Conversions:** Confusing kWh with MWh, or standard cubic meters ($Sm^3$) with standard liters.
2. **Double Counting Green Power:** Claiming zero Scope 2 emissions while selling the associated RECs to a third party.
3. **Ignoring Biogenic CO2:** Biofuels and biomass must be reported separately from fossil fuel combustion.
4. **Omitting Fugitive Leaks:** Failure to track periodic HVAC top-ups and refrigerant servicing records.

---

## Fast-Track Your Calculations

Instead of maintaining fragile multi-tab spreadsheets with hardcoded multipliers, utilize our verified tools:
* Use the **[Carbon ESG Online Calculator](https://carbonesg.online/calculator/)** to calculate your Scope 1, Scope 2, and intensity ratios with instant mass-balance validation in your browser.
* For batch processing of multi-page utility records and vendor invoices, download **[Carbon Engine](https://carbonesg.online/products/carbon-engine)** for complete, on-device AI automation on your local PC.


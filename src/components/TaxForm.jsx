import React, { useState, useEffect } from 'react';
import { Calculator, Euro, Info, Plus, Trash2, Home, AlertCircle } from 'lucide-react';

const TaxForm = () => {
    // State
    const [isEU, setIsEU] = useState(true);
    const [rentedDays, setRentedDays] = useState(0);
    const [income, setIncome] = useState(0);

    // Expenses
    const [directExpenses, setDirectExpenses] = useState([
        { id: '1', name: 'Platform Fees (Airbnb/Booking)', amount: 0 },
        { id: '2', name: 'Cleaning Services', amount: 0 },
        { id: '3', name: 'Legal/Accounting', amount: 0 }
    ]);

    const [annualExpenses, setAnnualExpenses] = useState([
        { id: '1', name: 'IBI (Property Tax)', amount: 0 },
        { id: '2', name: 'Community Fees', amount: 0 },
        { id: '3', name: 'Home Insurance', amount: 0 },
        { id: '4', name: 'Utilities (Elec/Water/Net)', amount: 0 },
        { id: '5', name: 'Mortgage Interest', amount: 0 },
    ]);

    const [cadastralValue, setCadastralValue] = useState(0); // Construction value for depreciation

    // Calculated Values
    const [taxData, setTaxData] = useState({
        prorationFactor: 0,
        totalDirect: 0,
        totalAnnual: 0,
        depreciation: 0,
        totalProrated: 0,
        totalDeductible: 0,
        taxBase: 0,
        taxRate: 0.19,
        taxDue: 0
    });

    useEffect(() => {
        const totalDays = 366; // 2024 is a leap year
        const proration = rentedDays > 0 ? (rentedDays / totalDays) : 0;

        // Sum Expenses
        const sumDirect = directExpenses.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);
        const sumAnnual = annualExpenses.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);

        // Depreciation: 3% of Cadastral Value (Construction)
        const depreciationCalc = (parseFloat(cadastralValue) || 0) * 0.03;

        const proratedAndDepreciation = (sumAnnual + depreciationCalc) * proration;

        const deductible = isEU ? (sumDirect + proratedAndDepreciation) : 0;
        const base = Math.max(0, (parseFloat(income) || 0) - deductible);
        const rate = isEU ? 0.19 : 0.24;
        const due = base * rate;

        setTaxData({
            prorationFactor: proration,
            totalDirect: sumDirect,
            totalAnnual: sumAnnual,
            depreciation: depreciationCalc,
            totalProrated: proratedAndDepreciation,
            totalDeductible: deductible,
            taxBase: base,
            taxRate: rate,
            taxDue: due
        });
    }, [isEU, rentedDays, income, directExpenses, annualExpenses, cadastralValue]);

    const updateDirectExpense = (id, val) => {
        setDirectExpenses(directExpenses.map(e => e.id === id ? { ...e, amount: val } : e));
    };

    const updateAnnualExpense = (id, val) => {
        setAnnualExpenses(annualExpenses.map(e => e.id === id ? { ...e, amount: val } : e));
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* LEFT COLUMN: INPUTS */}
            <div className="lg:col-span-2 space-y-8">

                {/* 1. General Info */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                        <Info size={20} className="text-blue-600" /> General Information
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Residency Status</label>
                            <div className="flex gap-4">
                                <button
                                    onClick={() => setIsEU(true)}
                                    className={`flex-1 py-2 px-4 rounded-lg border ${isEU ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300'}`}
                                >
                                    EU / EEA
                                </button>
                                <button
                                    onClick={() => setIsEU(false)}
                                    className={`flex-1 py-2 px-4 rounded-lg border ${!isEU ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300'}`}
                                >
                                    Non-EU
                                </button>
                            </div>
                            {!isEU && <p className="text-xs text-red-500 mt-1">Expenses are not deductible for non-EU residents.</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Days Rented in 2024</label>
                            <input
                                type="number"
                                min="0"
                                max="366"
                                value={rentedDays}
                                onChange={(e) => setRentedDays(Number(e.target.value))}
                                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                            <p className="text-xs text-gray-500 mt-1">Out of 366 total days</p>
                        </div>
                    </div>
                </div>

                {/* 2. Income */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                        <Euro size={20} className="text-green-600" /> Rental Income
                    </h2>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Total Gross Income (€)</label>
                        <input
                            type="number"
                            value={income}
                            onChange={(e) => setIncome(e.target.value)}
                            className="w-full p-3 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                            placeholder="0.00"
                        />
                    </div>
                </div>

                {/* 3. Expenses (Conditional) */}
                {isEU && (
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                            <Calculator size={20} className="text-orange-600" /> Deductible Expenses
                        </h2>

                        {/* Direct Expenses */}
                        <div className="mb-6">
                            <h3 className="font-medium text-gray-900 mb-3">Direct Expenses (100% Deductible)</h3>
                            <div className="space-y-3">
                                {directExpenses.map(exp => (
                                    <div key={exp.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                                        <span className="text-sm text-gray-600">{exp.name}</span>
                                        <div className="flex items-center gap-2">
                                            <span>€</span>
                                            <input
                                                type="number"
                                                value={exp.amount}
                                                onChange={(e) => updateDirectExpense(exp.id, e.target.value)}
                                                className="w-24 p-1 border border-gray-300 rounded text-right"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Annual Expenses */}
                        <div>
                            <div className="flex justify-between items-end mb-3">
                                <h3 className="font-medium text-gray-900">Annual Expenses (Prorated)</h3>
                                <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded">
                                    Proration Factor: {(taxData.prorationFactor * 100).toFixed(2)}%
                                </span>
                            </div>
                            <div className="space-y-3">
                                {annualExpenses.map(exp => (
                                    <div key={exp.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                                        <span className="text-sm text-gray-600">{exp.name}</span>
                                        <div className="flex items-center gap-2">
                                            <span>€</span>
                                            <input
                                                type="number"
                                                value={exp.amount}
                                                onChange={(e) => updateAnnualExpense(exp.id, e.target.value)}
                                                className="w-24 p-1 border border-gray-300 rounded text-right"
                                            />
                                        </div>
                                    </div>
                                ))}

                                {/* Depreciation Special Case */}
                                <div className="bg-orange-50 p-3 rounded-lg border border-orange-100">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-sm font-medium text-gray-700">Depreciation (3%)</span>
                                        <div className="text-sm text-orange-700">
                                            = €{taxData.depreciation.toFixed(2)} /year
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs text-gray-500">Cadastral Value (Construction only)</span>
                                        <div className="flex items-center gap-2">
                                            <span>€</span>
                                            <input
                                                type="number"
                                                value={cadastralValue}
                                                onChange={(e) => setCadastralValue(e.target.value)}
                                                className="w-24 p-1 border border-gray-300 rounded text-right"
                                                placeholder="Constr. Val"
                                            />
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* RIGHT COLUMN: SUMMARY */}
            <div className="lg:col-span-1">
                <div className="sticky top-8 space-y-6">

                    <div className="bg-white p-6 rounded-xl shadow-lg border border-blue-100">
                        <h2 className="text-xl font-bold text-gray-800 mb-6">Tax Calculation</h2>

                        <div className="space-y-4 text-sm">
                            <div className="flex justify-between text-gray-600">
                                <span>Gross Income</span>
                                <span className="font-medium">€{(parseFloat(income) || 0).toFixed(2)}</span>
                            </div>

                            <div className="flex justify-between text-gray-600">
                                <span>- Deductible Expenses</span>
                                <span className="text-red-500 font-medium">-€{taxData.totalDeductible.toFixed(2)}</span>
                            </div>

                            <div className="pt-3 border-t border-dashed">
                                <div className="flex justify-between items-center mb-1">
                                    <span className="font-bold text-gray-800">Taxable Base</span>
                                    <span className="font-bold text-gray-900 text-lg">€{taxData.taxBase.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-xs text-gray-500">
                                    <span>Tax Rate</span>
                                    <span>{taxData.taxRate * 100}%</span>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-gray-200">
                                <div className="flex justify-between items-end">
                                    <span className="font-bold text-xl text-blue-900">Tax Due</span>
                                    <span className="font-bold text-2xl text-blue-600">€{taxData.taxDue.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>

                        <button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors">
                            Save Calculation
                        </button>
                    </div>

                    <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200 text-sm text-yellow-800 flex gap-3">
                        <AlertCircle size={20} className="flex-shrink-0" />
                        <div>
                            <p className="font-bold mb-1">Don't forget!</p>
                            <p>You must also file <strong>Imputed Income</strong> for the {366 - rentedDays} days the property was NOT rented.</p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default TaxForm;

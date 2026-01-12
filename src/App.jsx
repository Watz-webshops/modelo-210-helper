import React from 'react';
import TaxForm from './components/TaxForm';

function App() {
    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 py-8 px-4">
            <div className="max-w-4xl mx-auto">
                <header className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-blue-900 mb-2">Modelo 210 Calculator</h1>
                    <p className="text-gray-600">Annual Rental Income Declaration (Short-Term Rentals)</p>
                    <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-800 inline-block">
                        <strong>Check Deadline:</strong> For income earned in the previous year, file between <strong>Jan 1 - Jan 20</strong>.
                    </div>
                </header>

                <main>
                    <TaxForm />
                </main>

                <footer className="mt-12 text-center text-sm text-gray-500">
                    <p>Disclaimer: This tool is for informational purposes only. Consult a tax advisor for official filing.</p>
                </footer>
            </div>
        </div>
    );
}

export default App;

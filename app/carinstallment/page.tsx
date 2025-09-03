"use client";

import Image from "next/image";
import React, { useState } from "react";

const App: React.FC = () => {
  const [carPrice, setCarPrice] = useState<string>("");
  const [interestRate, setInterestRate] = useState<string>("");
  const [downPayment, setDownPayment] = useState<string>("15");
  const [loanTerm, setLoanTerm] = useState<string>("12");
  const [monthlyPayment, setMonthlyPayment] = useState<number | null>(null);

  const calculateInstallment = () => {
    const price = parseFloat(carPrice);
    const rate = parseFloat(interestRate);
    const downPercent = parseFloat(downPayment);
    const termMonths = parseFloat(loanTerm);

    if (price > 0 && rate >= 0 && downPercent >= 0 && termMonths > 0) {
      // สูตร เงินดาวน์ = ราคารถ * เงินดาวน์(%) / 100
      const downPaymentAmount = price * (downPercent / 100);
      
      // ยอดจัด = ราคารถ - เงินดาวน์
      const loanAmount = price - downPaymentAmount;

      // ดอกเบี้ยต่อปี = ยอดจัด * ดอกเบี้ยต่อปี(%) / 100
      const annualInterest = loanAmount * (rate / 100);

      // ดอกเบี้ยทั้งหมด = (จำนวนเดือน/12) * ดอกเบี้ยต่อปี
      const totalInterest = (termMonths / 12) * annualInterest;

      // ยอดเงินที่ต้องการผ่อนทั้งหมด = ยอดจัด + ดอกเบี้ยทั้งหมด
      const totalLoanPayment = loanAmount + totalInterest;

      // ยอดเงินที่ต้องผ่อนต่อเดือน = ยอดเงินที่ต้องผ่อนต่อทั้งหมด/จำนวนเดือน
      const monthlyInstallment = totalLoanPayment / termMonths;

      setMonthlyPayment(monthlyInstallment);
    } else {
      setMonthlyPayment(null);
    }
  };

  const resetFields = () => {
    setCarPrice("");
    setInterestRate("");
    setDownPayment("15");
    setLoanTerm("12");
    setMonthlyPayment(null);
  };

  const isFormValid = carPrice !== "" && interestRate !== "" && parseFloat(carPrice) > 0 && parseFloat(interestRate) >= 0;

  return (
    <div className="min-h-screen bg-pink-100 flex items-center justify-center font-sans p-4">
      {/* Card container */}
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8 space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-pink-800">Car Installment Calculator</h1>
          <p className="text-gray-500 mt-1">คำนวณค่างวดรถยนต์</p>
        </div>
        <div className="flex justify-center">
          <Image
            src="/carinstallment.png"
            alt="carinstallment Chart"
            className="rounded-lg object-cover"
            width={100}
            height={100}
          />
        </div>
        {/* Input Form */}
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          {/* Car Price Input */}
          <div>
            <label htmlFor="carPrice" className="block text-sm font-medium text-gray-700">
              ราคารถยนต์ (บาท)
            </label>
            <input
              type="number"
              id="carPrice"
              name="carPrice"
              value={carPrice}
              onChange={(e) => setCarPrice(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
            />
          </div>

          {/* Interest Rate Input */}
          <div>
            <label htmlFor="interestRate" className="block text-sm font-medium text-gray-700">
              ดอกเบี้ยต่อปี (%)
            </label>
            <input
              type="number"
              id="interestRate"
              name="interestRate"
              value={interestRate}
              onChange={(e) => setInterestRate(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
            />
          </div>

          {/* Down Payment Percentage */}
          <div>
            <label className="block text-sm font-medium text-gray-700">เงินดาวน์ (%)</label>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
              {[15, 20, 25, 30, 35].map((percent) => (
                <label key={percent} className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="downPaymentPercentage"
                    value={percent}
                    checked={downPayment === percent.toString()}
                    onChange={(e) => setDownPayment(e.target.value)}
                    className="focus:ring-pink-500 h-4 w-4 text-pink-600 border-gray-300"
                  />
                  <span className="ml-2 text-sm text-gray-700">{percent}%</span>
                </label>
              ))}
            </div>
          </div>

          {/* Loan Term Months */}
          <div>
            <label htmlFor="loanTerm" className="block text-sm font-medium text-gray-700">
              จำนวนเดือนที่ผ่อน
            </label>
            <select
              id="loanTerm"
              name="loanTerm"
              value={loanTerm}
              onChange={(e) => setLoanTerm(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
            >
              {[12, 24, 36, 48, 60, 72].map((month) => (
                <option key={month} value={month}>
                  {month} เดือน
                </option>
              ))}
            </select>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button
              type="button"
              onClick={calculateInstallment}
              className={`w-full inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition-colors ${
                isFormValid ? "hover:bg-pink-700" : "opacity-50 cursor-not-allowed"
              }`}
              disabled={!isFormValid}
            >
              คำนวณ
            </button>
            <button
              type="button"
              onClick={resetFields}
              className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition-colors"
            >
              รีเซ็ท
            </button>
          </div>
        </form>

        {/* Result Display */}
        <div className="text-center pt-4">
          <p className="text-lg font-semibold text-gray-800">
            ค่างวดต่อเดือน: <span className="text-pink-600">{monthlyPayment !== null ? monthlyPayment.toFixed(2) : "0.00"}</span> บาท
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;
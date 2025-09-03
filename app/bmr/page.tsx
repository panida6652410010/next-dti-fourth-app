"use client";

import Image from "next/image";
import React, { useState } from "react";

const App: React.FC = () => {
  // State variables for input values
  const [weight, setWeight] = useState<number | ''>('');
  const [height, setHeight] = useState<number | ''>('');
  const [age, setAge] = useState<number | ''>('');
  const [gender, setGender] = useState<string>('');
  const [bmr, setBmr] = useState<number | null>(null);

  // Function to handle the BMR calculation
  const calculateBMR = () => {
    // Check if all required fields are filled
    if (weight && height && age && gender) {
      let calculatedBMR: number;
      // Harris-Benedict formula based on gender
      if (gender === 'male') {
        calculatedBMR = 66 + (13.7 * Number(weight)) + (5 * Number(height)) - (6.8 * Number(age));
      } else { // female
        calculatedBMR = 665 + (9.6 * Number(weight)) + (1.8 * Number(height)) - (4.7 * Number(age));
      }
      setBmr(calculatedBMR);
    } else {
      // If any field is missing, set BMR to null to show an error or no result
      setBmr(null);
    }
  };

  // Function to handle the form reset
  const resetForm = () => {
    setWeight('');
    setHeight('');
    setAge('');
    setGender('');
    setBmr(null);
  };

  // Check if all required fields are filled to enable the calculate button
  const isFormValid = weight !== '' && height !== '' && age !== '' && gender !== '';

  return (
    <div className="min-h-screen bg-pink-100 flex items-center justify-center font-sans p-4">
      {/* Card container */}
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8 space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-pink-800">BMR Calculator</h1>
          <p className="text-gray-500 mt-1">คำนวณอัตราการเผาผลาญพลังงานพื้นฐาน</p>
        </div>
        <div className="flex justify-center">
          <Image src="/bmr.png" alt="BMR Chart" className="rounded-lg object-cover" width={100} height={100} />
        </div>

        {/* Input Form */}
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          {/* Weight Input */}
          <div>
            <label htmlFor="weight" className="block text-sm font-medium text-gray-700">
              น้ำหนัก (กิโลกรัม)
            </label>
            <input
              type="number"
              id="weight"
              name="weight"
              value={weight}
              onChange={(e) => setWeight(e.target.value === '' ? '' : Number(e.target.value))}
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
            />
          </div>

          {/* Height Input */}
          <div>
            <label htmlFor="height" className="block text-sm font-medium text-gray-700">
              ส่วนสูง (เซนติเมตร)
            </label>
            <input
              type="number"
              id="height"
              name="height"
              value={height}
              onChange={(e) => setHeight(e.target.value === '' ? '' : Number(e.target.value))}
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
            />
          </div>

          {/* Age Input */}
          <div>
            <label htmlFor="age" className="block text-sm font-medium text-gray-700">
              อายุ (ปี)
            </label>
            <input
              type="number"
              id="age"
              name="age"
              value={age}
              onChange={(e) => setAge(e.target.value === '' ? '' : Number(e.target.value))}
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
            />
          </div>

          {/* Gender Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700">เพศ</label>
            <div className="mt-2 flex items-center space-x-6">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="gender"
                  value="male"
                  checked={gender === 'male'}
                  onChange={(e) => setGender(e.target.value)}
                  className="focus:ring-pink-500 h-4 w-4 text-pink-600 border-gray-300"
                />
                <span className="ml-2 text-sm text-gray-700">ชาย</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  checked={gender === 'female'}
                  onChange={(e) => setGender(e.target.value)}
                  className="focus:ring-pink-500 h-4 w-4 text-pink-600 border-gray-300"
                />
                <span className="ml-2 text-sm text-gray-700">หญิง</span>
              </label>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button
              type="button"
              onClick={calculateBMR}
              className={`w-full inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white transition-colors ${isFormValid ? 'bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500' : 'bg-pink-400 opacity-50 cursor-not-allowed'}`}
              disabled={!isFormValid}
            >
              คำนวณ BMR
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition-colors"
            >
              รีเซ็ท
            </button>
          </div>
        </form>

        {/* Result Display */}
        <div className="text-center pt-4">
          <p className="text-lg font-semibold text-gray-800">
            BMR ที่คำนวณได้: <span className="text-pink-600">{bmr !== null ? bmr.toFixed(2) : '0.00'}</span> kcal/วัน
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;
"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info, AlertTriangle, Calculator, Repeat } from "lucide-react";
import { cn } from "@/lib/utils";

type Sex = 'male' | 'female';
type WeightUnit = 'kg' | 'lbs';
type HeightUnit = 'cm' | 'in';
type SCrUnit = 'mg/dL' | 'umol/L';

export const CrClCalculator = () => {
  // State
  const [sex, setSex] = useState<Sex>('male');
  const [age, setAge] = useState<string>('');
  const [weight, setWeight] = useState<string>('');
  const [weightUnit, setWeightUnit] = useState<WeightUnit>('kg');
  const [height, setHeight] = useState<string>('');
  const [heightUnit, setHeightUnit] = useState<HeightUnit>('cm');
  const [scr, setScr] = useState<string>('');
  const [scrUnit, setScrUnit] = useState<SCrUnit>('mg/dL');
  const [isObeseManual, setIsObeseManual] = useState<boolean>(false);
  const [isManualWeightOverride, setIsManualWeightOverride] = useState<boolean>(false);
  const [customWeight, setCustomWeight] = useState<string>('');

  // Constants
  const KG_TO_LBS = 2.20462;
  const IN_TO_CM = 2.54;
  const SCR_CONVERSION = 88.4;

  // Conversions
  const ageVal = parseFloat(age) || 0;
  
  const weightKg = useMemo(() => {
    const val = parseFloat(weight) || 0;
    return weightUnit === 'kg' ? val : val / KG_TO_LBS;
  }, [weight, weightUnit]);

  const heightCm = useMemo(() => {
    const val = parseFloat(height) || 0;
    return heightUnit === 'cm' ? val : val * IN_TO_CM;
  }, [height, heightUnit]);

  const heightInches = heightCm / IN_TO_CM;

  const scrMgdL = useMemo(() => {
    const val = parseFloat(scr) || 0;
    return scrUnit === 'mg/dL' ? val : val / SCR_CONVERSION;
  }, [scr, scrUnit]);

  // Calculations
  const bmi = useMemo(() => {
    if (!weightKg || !heightCm || heightCm < 20) return 0;
    const heightM = heightCm / 100;
    return weightKg / (heightM * heightM);
  }, [weightKg, heightCm]);

  const bsa = useMemo(() => {
    if (!weightKg || !heightCm) return 0;
    // Mosteller Formula
    return Math.sqrt((heightCm * weightKg) / 3600);
  }, [weightKg, heightCm]);

  const ibw = useMemo(() => {
    if (!heightInches || heightInches < 60) {
      const base = sex === 'male' ? 50 : 45.5;
      return base;
    }
    const base = sex === 'male' ? 50 : 45.5;
    return base + 2.3 * (heightInches - 60);
  }, [sex, heightInches]);

  const ajbw = useMemo(() => {
    return ibw + 0.4 * (weightKg - ibw);
  }, [ibw, weightKg]);

  // Automatic logic for weight selection
  const isObeseAuto = bmi > 30 || (weightKg > 1.2 * ibw);
  const isUnderweight = bmi < 18.5 && bmi > 0;

  const weightToUse = useMemo(() => {
    if (isManualWeightOverride && customWeight) return parseFloat(customWeight) || 0;
    if (isUnderweight) return weightKg;
    if (isObeseAuto || isObeseManual) return ajbw;
    return Math.min(weightKg, ibw);
  }, [isManualWeightOverride, customWeight, isUnderweight, isObeseAuto, isObeseManual, weightKg, ibw, ajbw]);

  const crcl = useMemo(() => {
    if (!age || !height || !scr) return null;
    // Special check for weight: if manual skip normal weight, else check weight
    if (!isManualWeightOverride && !weight) return null;
    if (isManualWeightOverride && !customWeight) return null;

    const a = parseFloat(age);
    const w = weightToUse;
    const s = scrMgdL;
    if (isNaN(a) || isNaN(w) || isNaN(s) || s === 0) return null;
    
    let result = ((140 - a) * w) / (72 * s);
    if (sex === 'female') {
      result *= 0.85;
    }
    return result;
  }, [age, weight, height, scr, weightToUse, scrMgdL, sex, isManualWeightOverride, customWeight]);

  const getStage = (val: number) => {
    if (val >= 90) return { label: "Normal Renal Function", class: "text-green-600", desc: "Stage 1: GFR > 90 mL/min" };
    if (val >= 60) return { label: "Mild Decrease", class: "text-yellow-600", desc: "Stage 2: GFR 60-89 mL/min" };
    if (val >= 30) return { label: "Moderate Decrease", class: "text-orange-600", desc: "Stage 3: GFR 30-59 mL/min" };
    if (val >= 15) return { label: "Severe Decrease", class: "text-red-600", desc: "Stage 4: GFR 15-29 mL/min" };
    return { label: "Kidney Failure / ESRD", class: "text-red-800", desc: "Stage 5: GFR < 15 mL/min" };
  };

  const stage = crcl !== null ? getStage(crcl) : null;

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8 animate-in fade-in duration-700">
      {/* Medical Disclaimer */}
      <div className="border border-red-200 bg-red-50/50 rounded-xl p-4 shadow-sm">
        <p className="text-red-700 text-xs md:text-sm font-medium text-center tracking-tight leading-relaxed">
          Warning: For informational and educational purposes only. This tool is not a substitute for clinical judgment. 
          The Cockcroft-Gault equation should not be used in patients with rapidly changing renal function.
        </p>
      </div>

      <Card className="border shadow-2xl bg-white overflow-hidden rounded-2xl">
        <CardHeader className="bg-white border-b pb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-[#0056b3] rounded-xl shadow-lg shadow-blue-100">
              <Calculator className="w-6 h-6 text-white" />
            </div>
            <CardTitle 
              className="text-2xl md:text-3xl font-medium text-gray-900 tracking-tight"
              style={{ lineHeight: '1.4' }}
            >
              CrCl Calculator
            </CardTitle>
          </div>
          <CardDescription className="text-gray-500 font-medium leading-relaxed">
            Professional estimation of Creatinine Clearance for accurate drug dosing.
          </CardDescription>
        </CardHeader>

        <CardContent className="p-6 md:p-8 space-y-8">
          {/* Inputs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* Sex */}
            <div className="space-y-3">
              <Label className="text-xs font-medium text-gray-400 uppercase tracking-[0.15em]">Sex</Label>
              <RadioGroup 
                value={sex} 
                onValueChange={(v) => setSex(v as Sex)}
                className="flex gap-4"
              >
                <div className="flex items-center space-x-2 bg-white border border-gray-200 rounded-xl px-4 py-3 flex-1 cursor-pointer transition-all hover:border-[#0056b3] hover:shadow-sm">
                  <RadioGroupItem value="male" id="male" className="text-[#0056b3]" />
                  <Label htmlFor="male" className="cursor-pointer font-medium text-gray-700">Male</Label>
                </div>
                <div className="flex items-center space-x-2 bg-white border border-gray-200 rounded-xl px-4 py-3 flex-1 cursor-pointer transition-all hover:border-[#0056b3] hover:shadow-sm">
                  <RadioGroupItem value="female" id="female" className="text-[#0056b3]" />
                  <Label htmlFor="female" className="cursor-pointer font-medium text-gray-700">Female</Label>
                </div>
              </RadioGroup>
            </div>

            {/* Age */}
            <div className="space-y-3">
              <Label htmlFor="age" className="text-xs font-medium text-gray-400 uppercase tracking-[0.15em]">Age</Label>
              <div className="relative">
                <Input
                  id="age"
                  type="number"
                  placeholder="e.g. 65"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="bg-white h-14 text-lg border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-100 focus:border-[#0056b3] font-medium transition-all"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium text-sm">years</div>
              </div>
            </div>

            {/* Weight */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <Label htmlFor="weight" className="text-xs font-medium text-gray-400 uppercase tracking-[0.15em]">Weight</Label>
                <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-lg p-1">
                  <button 
                    onClick={() => setWeightUnit('kg')}
                    className={cn(
                      "px-2.5 py-1 text-[10px] font-medium rounded-md uppercase transition-all",
                      weightUnit === 'kg' ? "bg-white text-[#0056b3] shadow-sm ring-1 ring-slate-200" : "text-gray-400 hover:text-gray-600"
                    )}
                  >kg</button>
                  <button 
                    onClick={() => setWeightUnit('lbs')}
                    className={cn(
                      "px-2.5 py-1 text-[10px] font-medium rounded-md uppercase transition-all",
                      weightUnit === 'lbs' ? "bg-white text-[#0056b3] shadow-sm ring-1 ring-slate-200" : "text-gray-400 hover:text-gray-600"
                    )}
                  >lbs</button>
                </div>
              </div>
              <Input
                id="weight"
                type="number"
                placeholder={`0.0 ${weightUnit}`}
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="bg-white h-14 text-lg border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-100 focus:border-[#0056b3] font-medium transition-all"
              />
            </div>

            {/* Height */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <Label htmlFor="height" className="text-xs font-medium text-gray-400 uppercase tracking-[0.15em]">Height</Label>
                <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-lg p-1">
                  <button 
                    onClick={() => setHeightUnit('cm')}
                    className={cn(
                      "px-2.5 py-1 text-[10px] font-medium rounded-md uppercase transition-all",
                      heightUnit === 'cm' ? "bg-white text-[#0056b3] shadow-sm ring-1 ring-slate-200" : "text-gray-400 hover:text-gray-600"
                    )}
                  >cm</button>
                  <button 
                    onClick={() => setHeightUnit('in')}
                    className={cn(
                      "px-2.5 py-1 text-[10px] font-medium rounded-md uppercase transition-all",
                      heightUnit === 'in' ? "bg-white text-[#0056b3] shadow-sm ring-1 ring-slate-200" : "text-gray-400 hover:text-gray-600"
                    )}
                  >in</button>
                </div>
              </div>
              <Input
                id="height"
                type="number"
                placeholder={`0.0 ${heightUnit}`}
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="bg-white h-14 text-lg border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-100 focus:border-[#0056b3] font-medium transition-all"
              />
            </div>

            {/* Serum Creatinine */}
            <div className="space-y-3 md:col-span-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="scr" className="text-xs font-medium text-gray-400 uppercase tracking-[0.15em]">Serum Creatinine</Label>
                <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-lg p-1">
                  <button 
                    onClick={() => setScrUnit('mg/dL')}
                    className={cn(
                      "px-2.5 py-1 text-[10px] font-medium rounded-md uppercase transition-all",
                      scrUnit === 'mg/dL' ? "bg-white text-[#0056b3] shadow-sm ring-1 ring-slate-200" : "text-gray-400 hover:text-gray-600"
                    )}
                  >mg/dL</button>
                  <button 
                    onClick={() => setScrUnit('umol/L')}
                    className={cn(
                      "px-2.5 py-1 text-[10px] font-medium rounded-md uppercase transition-all",
                      scrUnit === 'umol/L' ? "bg-white text-[#0056b3] shadow-sm ring-1 ring-slate-200" : "text-gray-400 hover:text-gray-600"
                    )}
                  >µmol/L</button>
                </div>
              </div>
              <Input
                id="scr"
                type="number"
                step="0.01"
                placeholder="e.g. 1.1"
                value={scr}
                onChange={(e) => setScr(e.target.value)}
                className="bg-white h-14 text-lg border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-100 focus:border-[#0056b3] font-medium transition-all"
              />
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t">
            {/* Obesity Toggle */}
            <div className={cn(
              "flex flex-col space-y-4 p-5 rounded-2xl border transition-all duration-300",
              (isObeseAuto || isObeseManual) ? "bg-blue-50/50 border-blue-100" : "bg-slate-50 border-slate-200"
            )}>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="obesity-toggle" className="text-sm font-medium text-gray-800">
                    Patient is Obese / Use Adjusted Weight
                  </Label>
                  <div className="text-xs text-gray-500 font-medium">
                    {isObeseAuto ? (
                      <span className="text-blue-600 font-medium flex items-center gap-1">
                        <Info className="w-3 h-3" /> Auto-detected: BMI {bmi.toFixed(1)} or Weight &gt; 120% IBW
                      </span>
                    ) : (
                      "Switch to use Adjusted Body Weight (AjBW) logic"
                    )}
                  </div>
                </div>
                <Switch
                  id="obesity-toggle"
                  checked={isObeseAuto || isObeseManual}
                  onCheckedChange={setIsObeseManual}
                  disabled={isObeseAuto}
                  className="data-[state=checked]:bg-[#0056b3]"
                />
              </div>

              {/* Manual Override Option */}
              <div className="pt-4 border-t border-slate-200/50">
                <div className="flex items-center space-x-2 text-slate-600">
                  <input 
                    type="checkbox" 
                    id="manual-override" 
                    checked={isManualWeightOverride}
                    onChange={(e) => setIsManualWeightOverride(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 text-[#0056b3] focus:ring-[#0056b3]"
                  />
                  <Label htmlFor="manual-override" className="text-xs font-medium cursor-pointer">
                    Manual Weight Override (Clinical Judgment)
                  </Label>
                </div>
                
                {isManualWeightOverride && (
                  <div className="mt-4 animate-in slide-in-from-top-2 duration-300">
                    <Label htmlFor="manual-weight" className="text-[10px] font-medium text-gray-400 uppercase tracking-widest block mb-2">
                      Enter Custom Dosing Weight (kg)
                    </Label>
                    <Input
                      id="manual-weight"
                      type="number"
                      placeholder="Enter custom kg"
                      value={customWeight}
                      onChange={(e) => setCustomWeight(e.target.value)}
                      className="bg-white h-12 text-base border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-[#0056b3] font-medium"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Results Area */}
          {crcl !== null ? (
            <div className="space-y-6 pt-6 animate-in slide-in-from-bottom-4 duration-500">
              <div className="text-center space-y-2">
                <div className="text-xs font-medium text-[#0056b3] uppercase tracking-[0.2em]">Calculated CrCl</div>
                <div className="text-6xl md:text-7xl font-medium text-gray-900 tracking-tighter">
                  {crcl.toFixed(1)}
                  <span className="text-base md:text-xl font-medium ml-2 text-gray-400">mL/min</span>
                </div>
              </div>

              {stage && (
                <div className="flex flex-col items-center gap-2">
                  <div className={cn("text-xl md:text-2xl font-medium tracking-tight text-center", stage.class)}>
                    {stage.label}
                  </div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">{stage.desc}</div>
                </div>
              )}

              {/* Weight & Body Details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                <div className="p-4 bg-white border border-slate-100 rounded-xl shadow-sm">
                  <span className="text-[10px] text-gray-400 uppercase font-medium block mb-1 tracking-wider">BMI</span>
                  <span className="text-lg font-medium text-gray-800">
                    {(!weight || !height) ? "---" : bmi.toFixed(1)} <span className="text-xs font-normal text-gray-400">kg/m²</span>
                  </span>
                </div>
                <div className="p-4 bg-white border border-slate-100 rounded-xl shadow-sm">
                  <span className="text-[10px] text-gray-400 uppercase font-medium block mb-1 tracking-wider">BSA (Mosteller)</span>
                  <span className="text-lg font-medium text-gray-800">
                    {(!weight || !height) ? "---" : bsa.toFixed(2)} <span className="text-xs font-normal text-gray-400">m²</span>
                  </span>
                </div>
                <div className="p-4 bg-white border border-slate-100 rounded-xl shadow-sm">
                  <span className="text-[10px] text-gray-400 uppercase font-medium block mb-1 tracking-wider">Formula Weight</span>
                  <span className="text-lg font-medium text-gray-800">
                    {weightToUse.toFixed(1)} <span className="text-xs font-normal text-gray-400">kg</span>
                  </span>
                  <span className="text-[10px] text-blue-500 block font-medium mt-1">
                    {isManualWeightOverride ? '(Manual Entry)' : (isUnderweight ? '(Actual / ABW)' : (isObeseAuto || isObeseManual ? '(Adjusted / AjBW)' : (weightKg < ibw ? '(Actual / ABW)' : '(Ideal / IBW)')))}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-32 flex flex-col items-center justify-center border border-dashed border-gray-200 rounded-2xl text-gray-300 bg-slate-50/50">
              <Repeat className="w-8 h-8 mb-2 animate-spin-slow opacity-20" />
              <p className="text-xs font-medium uppercase tracking-widest">Awaiting Clinical Data</p>
            </div>
          )}

          {/* Summary/Button */}
          <Button 
            className="w-full h-14 bg-[#0056b3] hover:bg-[#004494] text-white text-lg font-medium rounded-xl shadow-xl shadow-blue-100 hover:shadow-blue-200 transition-all active:scale-[0.98]"
            onClick={() => {
              if (crcl !== null) {
                // Smooth scroll to results
                const resultsEl = document.querySelector('.tracking-tighter');
                resultsEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }
            }}
          >
            {crcl !== null ? "Re-calculate Result" : "Establish CrCl Estimation"}
          </Button>
        </CardContent>
      </Card>

      {/* Info Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Alert className="bg-white border-blue-100 rounded-2xl p-6">
          <Info className="h-4 w-4 text-[#0056b3]" />
          <AlertTitle className="text-[#0056b3] font-medium text-sm">Clinical Standard</AlertTitle>
          <AlertDescription className="text-gray-500 text-xs leading-[1.8] font-medium">
            Most FDA-approved drug labels are based on the Cockcroft-Gault equation. Our tool provides a precise estimate for medication dosing adjustments.
          </AlertDescription>
        </Alert>

        <Alert className="bg-white border-blue-100 rounded-2xl p-6">
          <AlertTriangle className="h-4 w-4 text-orange-500" />
          <AlertTitle className="text-orange-600 font-medium text-sm">Smart Logic</AlertTitle>
          <AlertDescription className="text-gray-500 text-xs leading-[1.8] font-medium">
            Includes automated weight selection logic (ABW, IBW, AjBW) with optional manual override for complex hospital protocols and narrow therapeutic medications.
          </AlertDescription>
        </Alert>
      </div>

      <p className="text-center text-[10px] uppercase tracking-widest text-gray-400 font-medium">
        &copy; 2026 Utilitymania Clinical Hub · Accuracy and Precision Primary
      </p>
    </div>
  );
};

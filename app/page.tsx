'use client'

import { useState } from 'react'
import Hero from '@/components/sections/Hero'
import FarmOnboarding from '@/components/sections/FarmOnboarding'
import VerificationStatus from '@/components/sections/VerificationStatus'
import WaterFindings from '@/components/sections/WaterFindings'
import WaterWallet from '@/components/sections/WaterWallet'
import InsolvencyExplanation from '@/components/sections/InsolvencyExplanation'
import SmartSwap from '@/components/sections/SmartSwap'
import SowingAdvisory from '@/components/sections/SowingAdvisory'
import MicroEducation from '@/components/sections/MicroEducation'
import ReportTypeSelector from '@/components/admin/ReportTypeSelector'
import OneYearReport from '@/components/admin/OneYearReport'
import MultiYearReport from '@/components/admin/MultiYearReport'
import type { OneYearGWData, MultiYearGWItem } from '@/lib/reportData'

type FlowStep =
  | 'hero'
  | 'onboarding'
  | 'verifying'
  | 'water-findings'
  | 'water-wallet'
  | 'insolvency'
  | 'smart-swap'
  | 'sowing-advisory'
  | 'education'

type UserMode = 'farmer' | 'admin'
type AdminStep = 'report-type' | 'one-year' | 'multi-year'

export default function Home() {
  const [currentStep, setCurrentStep] = useState<FlowStep>('hero')
  const [farmData, setFarmData] = useState<any>(null)
  const [userMode, setUserMode] = useState<UserMode>('farmer')
  const [adminStep, setAdminStep] = useState<AdminStep>('report-type')

  // Mock data - in production, this would come from API
  const mockVerificationItems = [
    {
      id: 'land',
      label: 'Land boundary verified',
      description: 'Matched with Bhulekh records',
      status: 'verified' as const,
    },
    {
      id: 'soil',
      label: 'Soil & aquifer detected',
      description: 'Found in Bhukosh database',
      status: 'verified' as const,
    },
    {
      id: 'groundwater',
      label: 'Groundwater depth estimated',
      description: 'Using CGWB & GRACE data',
      status: 'verified' as const,
    },
    {
      id: 'terrain',
      label: 'Terrain slope calculated',
      description: 'NASA DEM analysis complete',
      status: 'verified' as const,
    },
    {
      id: 'rainfall',
      label: 'Rainfall trend fetched',
      description: 'IMD historical data loaded',
      status: 'verified' as const,
    },
  ]

  const mockWaterFindings = {
    aquiferType: 'Alluvial aquifer with moderate permeability',
    groundwaterDepth: 'Approximately 45 meters below surface',
    rechargeStatus: 'below-normal' as const,
    riskLevel: 'warning' as const,
  }

  const mockWaterWallet = {
    availableWater: 320,
    cropWaterRequirement: 450,
    cropName: 'Wheat',
    status: 'insolvent' as const,
  }

  const mockCrops = [
    {
      name: 'Pearl Millet (Bajra)',
      waterNeed: 250,
      profitPerLiter: 2.5,
      status: 'safe' as const,
      isRecommended: true,
    },
    {
      name: 'Sorghum (Jowar)',
      waterNeed: 280,
      profitPerLiter: 2.2,
      status: 'safe' as const,
      isRecommended: false,
    },
    {
      name: 'Wheat',
      waterNeed: 450,
      profitPerLiter: 1.8,
      status: 'danger' as const,
      isRecommended: false,
    },
  ]

  const mockTop3Days = [
    {
      date: '2026-02-06',
      rain_mm: 0.0,
      rain_prob: 0,
      reasons: [
        'Soil temperature suitable',
        'Soil moisture low',
        'Rain probability acceptable',
        'No heavy rainfall expected',
      ],
      score: 7,
      soil_moisture: 0.131,
      soil_temp: 25.71,
    },
    {
      date: '2026-02-07',
      rain_mm: 0.0,
      rain_prob: 0,
      reasons: [
        'Soil temperature suitable',
        'Soil moisture low',
        'Rain probability acceptable',
        'No heavy rainfall expected',
      ],
      score: 7,
      soil_moisture: 0.128,
      soil_temp: 25.26,
    },
    {
      date: '2026-02-08',
      rain_mm: 0.0,
      rain_prob: 0,
      reasons: [
        'Soil temperature suitable',
        'Soil moisture low',
        'Rain probability acceptable',
        'No heavy rainfall expected',
      ],
      score: 7,
      soil_moisture: 0.124,
      soil_temp: 25.22,
    },
  ]

  // Admin: One-year report mock data (Shirol - from your first HTML)
  const mockOneYearData: OneYearGWData = {
    locationName: 'Shirol',
    totalGWAvailability: { total: 10819.520001444782, non_command: 10819.520001444782 },
    stageOfExtraction: { total: 38.5678565340177, non_command: 38.5678565340177 },
    category: { total: 'safe', non_command: 'safe' },
    rechargeData: {
      agriculture: { total: 8686.833752450868, non_command: 8686.833752450868 },
      rainfall: { total: 2465.0637316303278, non_command: 2465.0637316303278 },
      total: { total: 11476.700318438643, non_command: 11476.700318438643 },
      surface_irrigation: { total: 7625.971558204269, non_command: 7625.971558204269 },
      gw_irrigation: { total: 1060.8621942465986, non_command: 1060.8621942465986 },
      water_body: { total: 93.17, non_command: 93.17 },
      artificial_structure: { total: 231.62349806351023, non_command: 231.62349806351023 },
    },
    draftData: {
      agriculture: { total: 3980.462872667039, non_command: 3980.462872667039 },
      domestic: { total: 192.40374286559592, non_command: 192.40374286559592 },
      total: { total: 4172.856951826573, non_command: 4172.856951826573 },
      industry: { total: 0.0, non_command: 0.0 },
    },
    availabilityForFutureUse: { total: 6646.66304961821, non_command: 6646.66304961821 },
    gwlevelData: null,
  }

  // Admin: Multi-year report mock data (from your second HTML)
  const mockMultiYearData: MultiYearGWItem[] = [
    {
      year: '2016-17',
      data: {
        locationName: 'SHIROL',
        rainfall: 8435.201091736166,
        recharge: { total: { total: 11019.842382394905, non_command: 11019.842382394905 } },
        draft: { total: { total: 9995.518422797079, non_command: 2539.5246989444977 } },
        category: { total: 'safe', non_command: 'safe' },
      },
    },
    {
      year: '2019-20',
      data: {
        locationName: 'SHIROL',
        rainfall: 392.7138437857827,
        recharge: { total: { total: 11465.777323290153, non_command: 11465.777323290153 } },
        draft: { total: { total: 4159.791381459564, non_command: 4159.791381459564 } },
        category: { total: 'safe', non_command: 'safe' },
      },
    },
    {
      year: '2021-22',
      data: {
        locationName: 'SHIROL',
        rainfall: 392.7138437857827,
        recharge: { total: { total: 11470.153890334108, non_command: 11470.153890334108 } },
        draft: { total: { total: 4167.944874256049, non_command: 4167.944874256049 } },
        category: { total: 'safe', non_command: 'safe' },
      },
    },
    {
      year: '2022-23',
      data: {
        locationName: 'SHIROL',
        rainfall: 392.7138437857827,
        recharge: { total: { total: 11479.927978502725, non_command: 11479.927978502725 } },
        draft: { total: { total: 4170.345400639054, non_command: 4170.345400639054 } },
        category: { total: 'safe', non_command: 'safe' },
      },
    },
    {
      year: '2023-24',
      data: {
        locationName: 'Shirol',
        rainfall: 392.7138437857827,
        recharge: { total: { total: 11467.233650773614, non_command: 11467.233650773614 } },
        draft: { total: { total: 4170.9174468520905, non_command: 4170.9174468520905 } },
        category: { total: 'safe', non_command: 'safe' },
      },
    },
    {
      year: '2024-25',
      data: {
        locationName: 'Shirol',
        rainfall: 392.7138437857827,
        recharge: { total: { total: 11476.700318438643, non_command: 11476.700318438643 } },
        draft: { total: { total: 4172.856951826573, non_command: 4172.856951826573 } },
        category: { total: 'safe', non_command: 'safe' },
      },
    },
  ]

  const handleGetStarted = () => {
    setUserMode('farmer')
    setCurrentStep('onboarding')
  }

  const handleAdminReports = () => {
    setUserMode('admin')
    setAdminStep('report-type')
  }

  const handleAdminBackToHome = () => {
    setUserMode('farmer')
    setAdminStep('report-type')
    setCurrentStep('hero')
  }

  const handleAdminBackToReportType = () => {
    setAdminStep('report-type')
  }

  const handleFarmSubmit = (data: any) => {
    setFarmData(data)
    setCurrentStep('verifying')
    
    // Simulate verification delay
    setTimeout(() => {
      setCurrentStep('water-findings')
    }, 2000)
  }

  const handleContinueFromFindings = () => {
    setCurrentStep('water-wallet')
  }

  const handleContinueFromWallet = () => {
    if (mockWaterWallet.status === 'insolvent') {
      setCurrentStep('insolvency')
    } else {
      setCurrentStep('smart-swap')
    }
  }

  const handleContinueFromInsolvency = () => {
    setCurrentStep('smart-swap')
  }

  const handleContinueFromSwap = () => {
    setCurrentStep('sowing-advisory')
  }

  const handleContinueFromAdvisory = () => {
    setCurrentStep('education')
  }

  // Admin flow: Gram Panchayat / Municipal Corp / Krishi Kendra
  if (userMode === 'admin') {
    if (adminStep === 'report-type') {
      return (
        <ReportTypeSelector
          onSelectOneYear={() => setAdminStep('one-year')}
          onSelectMultiYear={() => setAdminStep('multi-year')}
          onBack={handleAdminBackToHome}
        />
      )
    }
    if (adminStep === 'one-year') {
      return (
        <OneYearReport
          data={mockOneYearData}
          onBack={handleAdminBackToReportType}
        />
      )
    }
    if (adminStep === 'multi-year') {
      return (
        <MultiYearReport
          rawData={mockMultiYearData}
          locationName="Shirol"
          onBack={handleAdminBackToReportType}
        />
      )
    }
  }

  // Farmer flow
  switch (currentStep) {
    case 'hero':
      return (
        <Hero
          onGetStarted={handleGetStarted}
          onAdminReports={handleAdminReports}
        />
      )
    
    case 'onboarding':
      return <FarmOnboarding onSubmit={handleFarmSubmit} />
    
    case 'verifying':
      return <VerificationStatus items={mockVerificationItems} />
    
    case 'water-findings':
      return (
        <div className="pb-24">
          <WaterFindings data={mockWaterFindings} />
          <div className="fixed bottom-8 left-0 right-0 px-4 flex justify-center z-10">
            <button
              onClick={handleContinueFromFindings}
              className="btn-primary w-full max-w-xl"
            >
              Continue to Water Budget
            </button>
          </div>
        </div>
      )
    
    case 'water-wallet':
      return (
        <div className="pb-24">
          <WaterWallet data={mockWaterWallet} />
          <div className="fixed bottom-8 left-0 right-0 px-4 flex justify-center z-10">
            <button
              onClick={handleContinueFromWallet}
              className="btn-primary w-full max-w-xl"
            >
              {mockWaterWallet.status === 'insolvent' ? 'Why is this risky?' : 'See Crop Options'}
            </button>
          </div>
        </div>
      )
    
    case 'insolvency':
      return (
        <div className="pb-24">
          <InsolvencyExplanation
            cropName={mockWaterWallet.cropName}
            waterDeficit={mockWaterWallet.cropWaterRequirement - mockWaterWallet.availableWater}
            rechargeDrop={25}
            borewellRiskDays={45}
          />
          <div className="fixed bottom-8 left-0 right-0 px-4 flex justify-center z-10">
            <button
              onClick={handleContinueFromInsolvency}
              className="btn-primary w-full max-w-xl"
            >
              See Better Crop Options
            </button>
          </div>
        </div>
      )
    
    case 'smart-swap':
      return (
        <div className="pb-24">
          <SmartSwap crops={mockCrops} availableWater={mockWaterWallet.availableWater} />
          <div className="fixed bottom-8 left-0 right-0 px-4 flex justify-center z-10">
            <button
              onClick={handleContinueFromSwap}
              className="btn-primary w-full max-w-xl"
            >
              See Sowing Schedule
            </button>
          </div>
        </div>
      )
    
    case 'sowing-advisory':
      return (
        <div className="pb-24">
          <SowingAdvisory top_3_days={mockTop3Days} />
          <div className="fixed bottom-8 left-0 right-0 px-4 flex justify-center z-10">
            <button
              onClick={handleContinueFromAdvisory}
              className="btn-secondary w-full max-w-xl"
            >
              Learn How JalNiti Works
            </button>
          </div>
        </div>
      )
    
    case 'education':
      return (
        <div className="pb-24">
          <MicroEducation />
          <div className="fixed bottom-8 left-0 right-0 px-4 flex justify-center z-10">
            <button
              onClick={() => setCurrentStep('hero')}
              className="btn-secondary w-full max-w-xl"
            >
              Start Over
            </button>
          </div>
        </div>
      )
    
    default:
      return <Hero onGetStarted={handleGetStarted} onAdminReports={handleAdminReports} />
  }
}

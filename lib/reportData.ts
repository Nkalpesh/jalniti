// One-year report data shape (from your first HTML)
export interface OneYearGWData {
  locationName: string
  totalGWAvailability: { total: number; non_command: number }
  stageOfExtraction: { total: number; non_command: number }
  category: { total: string; non_command: string }
  rechargeData: {
    agriculture: { total: number; non_command: number }
    rainfall: { total: number; non_command: number }
    total: { total: number; non_command: number }
    surface_irrigation: { total: number; non_command: number }
    gw_irrigation: { total: number; non_command: number }
    water_body: { total: number; non_command: number }
    artificial_structure: { total: number; non_command: number }
  }
  draftData: {
    agriculture: { total: number; non_command: number }
    domestic: { total: number; non_command: number }
    total: { total: number; non_command: number }
    industry: { total: number; non_command: number }
  }
  availabilityForFutureUse: { total: number; non_command: number }
  gwlevelData: unknown
}

// Multi-year report data shape (from your second HTML)
export interface MultiYearGWItem {
  year: string
  data: {
    locationName: string
    rainfall: number
    recharge: { total: { total: number; non_command: number } }
    draft: { total: { total: number; non_command: number } }
    category: { total: string; non_command: string }
  }
}

export interface ProcessedMultiYearRow {
  year: string
  rainfall: number
  recharge: number
  draft: number
  netAvailability: number
  category: string
}

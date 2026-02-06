# Farm Onboarding API Integration Guide

## API Endpoints Required

### 1. Get Districts
```
GET /api/districts?category=rural|urban
Response: [{ id: string, name: string, nameMarathi: string }]
```

### 2. Get Talukas
```
GET /api/talukas?districtId={districtId}
Response: [{ id: string, name: string, nameMarathi: string }]
```

### 3. Get Villages
```
GET /api/villages?talukaId={talukaId}
Response: [{ id: string, name: string, nameMarathi: string, code: string }]
```

### 4. Search Plot/Farmer Records
```
GET /api/plot/search?state=Maharashtra&category={category}&district={districtId}&taluka={talukaId}&village={villageId}&plotNo={plotNo}
Response: {
  records: [
    {
      surveyNo: string,
      totalArea: number,
      potKharaba: number,
      ownerName: string,
      khataNo: string
    }
  ]
}
```

## Integration Steps

1. Replace mock data in `FarmOnboarding.tsx` with actual API calls
2. Add loading states for dropdowns
3. Add error handling for API failures
4. Cache district/taluka/village data for better UX

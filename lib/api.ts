const API_URL = process.env.FORECOURIQ_API_URL || 'https://dms.forecouriq.co.uk'
const API_KEY = process.env.FORECOURIQ_API_KEY

export interface Vehicle {
  id: string
  slug: string
  make: string
  model: string
  variant: string
  year: number
  price: number
  mileage: number
  registration: string
  colour: string
  fuel_type: string
  transmission: string
  body_type: string
  engine_size: string
  doors: number
  mot_expiry: string
  service_history: string
  hpi_clear: boolean
  condition: string
  images: string[]
  description: string
  features: string[]
  status: 'available' | 'sold' | 'reserved'
  created_at: string
}

export async function getVehicles(params?: {
  make?: string
  limit?: number
  featured?: boolean
}) {
  try {
    // In a real scenario, this would be a fetch call to the DMS API
    // const res = await fetch(`${API_URL}/api/vehicles?${new URLSearchParams(params as any)}`, {
    //   headers: { 'Authorization': `Bearer ${API_KEY}` },
    //   next: { revalidate: 300 }
    // })
    // return res.json()

    // For demo purposes, we'll return mock data if the API fails or is unset
    return MOCK_VEHICLES.filter(v => 
      (!params?.make || v.make === params.make) &&
      (!params?.featured || v.status === 'available')
    ).slice(0, params?.limit || 100)
  } catch (error) {
    console.error('Failed to fetch vehicles:', error)
    return []
  }
}

export async function getVehicleBySlug(slug: string): Promise<Vehicle | null> {
  try {
    // const res = await fetch(`${API_URL}/api/vehicles/${slug}`, {
    //   headers: { 'Authorization': `Bearer ${API_KEY}` },
    //   next: { revalidate: 300 }
    // })
    // return res.json()
    return MOCK_VEHICLES.find(v => v.slug === slug) || null
  } catch (error) {
    console.error('Failed to fetch vehicle:', error)
    return null
  }
}

export async function submitLead(data: any) {
  try {
    // const res = await fetch(`${API_URL}/api/leads`, {
    //   method: 'POST',
    //   headers: { 
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${API_KEY}` 
    //   },
    //   body: JSON.stringify(data)
    // })
    // return res.json()
    console.log('Lead submitted:', data)
    return { success: true }
  } catch (error) {
    console.error('Failed to submit lead:', error)
    return { success: false }
  }
}

const MOCK_VEHICLES: Vehicle[] = [
  {
    id: '1',
    slug: '2021-bmw-m4-competition-dn21xyz',
    make: 'BMW',
    model: 'M4',
    variant: 'Competition',
    year: 2021,
    price: 54950,
    mileage: 18500,
    registration: 'DN21 XYZ',
    colour: 'Brooklyn Grey',
    fuel_type: 'Petrol',
    transmission: 'Automatic',
    body_type: 'Coupe',
    engine_size: '3.0L',
    doors: 2,
    mot_expiry: '2025-06-15',
    service_history: 'Full BMW Service History',
    hpi_clear: true,
    condition: 'Excellent',
    images: ['/stock/m4-1.jpg'],
    description: 'A stunning example of the BMW M4 Competition, finished in Brooklyn Grey with Silverstone/Black Extended Merino Leather. High specification including M Carbon Exterior Package, Comfort Pack, and Visibility Pack.',
    features: ['M Carbon Bucket Seats', 'Harmon Kardon Surround Sound', 'Heads-up Display', '360 Degree Camera'],
    status: 'available',
    created_at: '2024-04-01T10:00:00Z'
  },
  {
    id: '2',
    slug: '2019-porsche-911-carrera-s-p019abc',
    make: 'Porsche',
    model: '911',
    variant: 'Carrera S (992)',
    year: 2019,
    price: 82500,
    mileage: 12200,
    registration: 'PO19 ABC',
    colour: 'Crayon',
    fuel_type: 'Petrol',
    transmission: 'PDK',
    body_type: 'Coupe',
    engine_size: '3.0L',
    doors: 2,
    mot_expiry: '2025-03-10',
    service_history: 'Full Porsche Service History',
    hpi_clear: true,
    condition: 'Mint',
    images: ['/stock/911-1.jpg'],
    description: 'An exceptional 992 Carrera S finished in the highly desirable Crayon. Features include Sports Exhaust System, Sport Chrono Package, and BOSE Surround Sound.',
    features: ['Sport Chrono Package', 'Sports Exhaust', 'Panoramic Roof', 'PDLS+ Headlights'],
    status: 'available',
    created_at: '2024-04-05T12:00:00Z'
  },
  {
    id: '3',
    slug: '2022-audi-rs6-avant-rs22v8t',
    make: 'Audi',
    model: 'RS6',
    variant: 'Avant Vorsprung',
    year: 2022,
    price: 94950,
    mileage: 8400,
    registration: 'RS22 V8T',
    colour: 'Nardo Grey',
    fuel_type: 'Petrol',
    transmission: 'Tiptronic',
    body_type: 'Estate',
    engine_size: '4.0L',
    doors: 5,
    mot_expiry: '2025-09-20',
    service_history: 'Full Audi Service History',
    hpi_clear: true,
    condition: 'Like New',
    images: ['/stock/rs6-1.jpg'],
    description: 'The ultimate family estate. RS6 Avant Vorsprung edition, finished in Nardo Grey. Full Black Styling Pack and 22" Trapezoid design alloy wheels.',
    features: ['RS Sports Exhaust', 'B&O Advanced Sound System', 'Panoramic Sunroof', 'Carbon Twill Inlays'],
    status: 'available',
    created_at: '2024-04-10T09:00:00Z'
  },
  {
    id: '4',
    slug: '2020-land-rover-defender-110-dr20off',
    make: 'Land Rover',
    model: 'Defender',
    variant: '110 D240 HSE',
    year: 2020,
    price: 49950,
    mileage: 28000,
    registration: 'DR20 OFF',
    colour: 'Pangea Green',
    fuel_type: 'Diesel',
    transmission: 'Automatic',
    body_type: 'SUV',
    engine_size: '2.0L',
    doors: 5,
    mot_expiry: '2025-05-01',
    service_history: 'Full Land Rover History',
    hpi_clear: true,
    condition: 'Excellent',
    images: ['/stock/defender-1.jpg'],
    description: 'A very well maintained Defender 110 HSE in Pangea Green with Satin Wrap. High specification includes Windsor Leather, Meridian Sound, and Matrix LED headlights.',
    features: ['Air Suspension', 'Tow Pack', 'Cold Climate Pack', '3D Surround Camera'],
    status: 'available',
    created_at: '2024-04-12T15:00:00Z'
  },
  {
    id: '5',
    slug: '2023-mercedes-amg-c63-s-am23v8b',
    make: 'Mercedes-AMG',
    model: 'C63',
    variant: 'S Premium Plus',
    year: 2023,
    price: 76500,
    mileage: 4500,
    registration: 'AM23 V8B',
    colour: 'Obsidian Black',
    fuel_type: 'Petrol',
    transmission: 'AMG Speedshift',
    body_type: 'Coupe',
    engine_size: '4.0L',
    doors: 2,
    mot_expiry: '2026-03-01',
    service_history: 'First service due 2024',
    hpi_clear: true,
    condition: 'New',
    images: ['/stock/c63-1.jpg'],
    description: 'One of the last V8 C63 S Coupes. Premium Plus specification including Burmester Sound, Head-up display, and Panoramic roof.',
    features: ['AMG Performance Seats', 'Night Pack', 'Carbon Fibre Interior', 'Switchable Exhaust'],
    status: 'available',
    created_at: '2024-04-15T11:00:00Z'
  },
  {
    id: '6',
    slug: '2018-aston-martin-vantage-am18vnt',
    make: 'Aston Martin',
    model: 'Vantage',
    variant: 'V8',
    year: 2018,
    price: 79950,
    mileage: 15600,
    registration: 'AM18 VNT',
    colour: 'Magnetic Silver',
    fuel_type: 'Petrol',
    transmission: 'Automatic',
    body_type: 'Coupe',
    engine_size: '4.0L',
    doors: 2,
    mot_expiry: '2025-02-15',
    service_history: 'Full Aston Martin History',
    hpi_clear: true,
    condition: 'Superb',
    images: ['/stock/vantage-1.jpg'],
    description: 'Beautifully presented Vantage V8 in Magnetic Silver. Spec includes 20" forged wheels, comfort pack, and tech pack.',
    features: ['360 Camera', 'Blind Spot Monitoring', 'Heated & Ventilated Seats', 'Matte Black Quad Exhausts'],
    status: 'available',
    created_at: '2024-04-18T14:00:00Z'
  }
]

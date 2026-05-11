export type StateService = {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  availability: string;
  coverage: string;
};

export const stateServices: StateService[] = [
  { id: 'CA', name: 'California', city: 'Los Angeles', address: '2215 Harbor Ave, Los Angeles, CA', phone: '(310) 555-0142', availability: '24/7 dispatch', coverage: 'Coastal & inland' },
  { id: 'TX', name: 'Texas', city: 'Dallas', address: '1081 Commerce St, Dallas, TX', phone: '(214) 555-0224', availability: 'Same-day quotes', coverage: 'All major routes' },
  { id: 'FL', name: 'Florida', city: 'Tampa', address: '539 Harbor Blvd, Tampa, FL', phone: '(813) 555-0187', availability: 'Door-to-door support', coverage: 'East Coast & Gulf' },
  { id: 'NY', name: 'New York', city: 'Albany', address: '72 Freight Dr, Albany, NY', phone: '(518) 555-0139', availability: 'Real-time tracking', coverage: 'Northeast corridor' },
  { id: 'IL', name: 'Illinois', city: 'Chicago', address: '410 Lakeside Pkwy, Chicago, IL', phone: '(312) 555-0198', availability: 'Premium handling', coverage: 'Midwest hubs' },
  { id: 'GA', name: 'Georgia', city: 'Atlanta', address: '119 Logistics Blvd, Atlanta, GA', phone: '(404) 555-0123', availability: 'Express loading', coverage: 'South east' },
  { id: 'PA', name: 'Pennsylvania', city: 'Pittsburgh', address: '284 Terminal Rd, Pittsburgh, PA', phone: '(412) 555-0172', availability: 'Flexible windows', coverage: 'Northeast' },
  { id: 'OH', name: 'Ohio', city: 'Columbus', address: '702 Auto Pkwy, Columbus, OH', phone: '(614) 555-0105', availability: 'Door appointments', coverage: 'Central East' },
  { id: 'WA', name: 'Washington', city: 'Seattle', address: '154 Harbor St, Seattle, WA', phone: '(206) 555-0111', availability: 'Port-to-door', coverage: 'Northwest' },
  { id: 'AZ', name: 'Arizona', city: 'Phoenix', address: '220 Desert Ridge Rd, Phoenix, AZ', phone: '(602) 555-0153', availability: 'Rapid dispatch', coverage: 'Southwest' },
  { id: 'NC', name: 'North Carolina', city: 'Charlotte', address: '315 Freight Ln, Charlotte, NC', phone: '(704) 555-0131', availability: 'Flexible pickup', coverage: 'Southeast' },
  { id: 'MI', name: 'Michigan', city: 'Detroit', address: '498 Motor City Blvd, Detroit, MI', phone: '(313) 555-0191', availability: 'Secure loading', coverage: 'Great Lakes' },
  { id: 'NJ', name: 'New Jersey', city: 'Newark', address: '23 Terminal Ave, Newark, NJ', phone: '(973) 555-0164', availability: 'Coastal access', coverage: 'Northeast' },
  { id: 'VA', name: 'Virginia', city: 'Richmond', address: '907 Transport Way, Richmond, VA', phone: '(804) 555-0127', availability: 'Express lanes', coverage: 'Mid-Atlantic' },
  { id: 'MA', name: 'Massachusetts', city: 'Boston', address: '212 Harbor Rd, Boston, MA', phone: '(617) 555-0117', availability: 'Priority service', coverage: 'New England' },
  { id: 'CO', name: 'Colorado', city: 'Denver', address: '330 Mile High Blvd, Denver, CO', phone: '(303) 555-0148', availability: 'Mountain-ready', coverage: 'Rocky Mountain' },
  { id: 'TN', name: 'Tennessee', city: 'Nashville', address: '118 Music City Dr, Nashville, TN', phone: '(615) 555-0182', availability: 'Fast routing', coverage: 'Mid-South' },
  { id: 'IN', name: 'Indiana', city: 'Indianapolis', address: '223 Speedway Dr, Indianapolis, IN', phone: '(317) 555-0138', availability: 'Local hubs', coverage: 'Central' },
  { id: 'MO', name: 'Missouri', city: 'St. Louis', address: '670 Gateway Ave, St. Louis, MO', phone: '(314) 555-0155', availability: 'Route planning', coverage: 'Heartland' },
  { id: 'MD', name: 'Maryland', city: 'Baltimore', address: '450 Harborview Dr, Baltimore, MD', phone: '(410) 555-0114', availability: 'Seamless transfers', coverage: 'Chesapeake' },
  { id: 'MN', name: 'Minnesota', city: 'Minneapolis', address: '521 Lakeshore Rd, Minneapolis, MN', phone: '(612) 555-0170', availability: 'Temperature-safe', coverage: 'Upper Midwest' },
  { id: 'OR', name: 'Oregon', city: 'Portland', address: '83 Cascade Pkwy, Portland, OR', phone: '(503) 555-0145', availability: 'Port-to-door', coverage: 'Pacific Northwest' },
  { id: 'SC', name: 'South Carolina', city: 'Charleston', address: '95 Palmetto Ave, Charleston, SC', phone: '(843) 555-0129', availability: 'Door delivery', coverage: 'Coastal South' },
  { id: 'AL', name: 'Alabama', city: 'Birmingham', address: '314 Vulcan Blvd, Birmingham, AL', phone: '(205) 555-0196', availability: 'Flex schedules', coverage: 'Deep South' },
  { id: 'KY', name: 'Kentucky', city: 'Louisville', address: '180 Derby Ln, Louisville, KY', phone: '(502) 555-0177', availability: 'Smart routing', coverage: 'Mid-South' },
  { id: 'LA', name: 'Louisiana', city: 'New Orleans', address: '210 Crescent City St, New Orleans, LA', phone: '(504) 555-0186', availability: 'Port-authorized', coverage: 'Gulf Coast' },
  { id: 'OK', name: 'Oklahoma', city: 'Oklahoma City', address: '415 Energy Cir, Oklahoma City, OK', phone: '(405) 555-0167', availability: 'Rapid dispatch', coverage: 'Central Plains' },
  { id: 'CT', name: 'Connecticut', city: 'Hartford', address: '142 Charter Oak Ave, Hartford, CT', phone: '(860) 555-0128', availability: 'Premium service', coverage: 'New England' },
  { id: 'IA', name: 'Iowa', city: 'Des Moines', address: '318 Prairie Pkwy, Des Moines, IA', phone: '(515) 555-0133', availability: 'Reliable pickup', coverage: 'Upper Midwest' },
  { id: 'KS', name: 'Kansas', city: 'Wichita', address: '402 Plains Rd, Wichita, KS', phone: '(316) 555-0192', availability: 'Flexible coverage', coverage: 'Central Plains' },
  { id: 'NV', name: 'Nevada', city: 'Las Vegas', address: '719 Strip Ave, Las Vegas, NV', phone: '(702) 555-0141', availability: 'Rapid transit', coverage: 'Southwest' },
  { id: 'AR', name: 'Arkansas', city: 'Little Rock', address: '89 Riverfront Blvd, Little Rock, AR', phone: '(501) 555-0136', availability: 'Secure loading', coverage: 'Mid-South' },
  { id: 'UT', name: 'Utah', city: 'Salt Lake City', address: '378 Mountain View Dr, Salt Lake City, UT', phone: '(801) 555-0173', availability: 'Timely routes', coverage: 'Rockies' },
  { id: 'MS', name: 'Mississippi', city: 'Jackson', address: '224 Magnolia St, Jackson, MS', phone: '(601) 555-0165', availability: 'Local trust', coverage: 'Deep South' },
  { id: 'NM', name: 'New Mexico', city: 'Albuquerque', address: '261 High Desert Rd, Albuquerque, NM', phone: '(505) 555-0119', availability: 'Route optimization', coverage: 'Southwest' },
  { id: 'NE', name: 'Nebraska', city: 'Omaha', address: '502 Riverfront St, Omaha, NE', phone: '(402) 555-0174', availability: 'Wide coverage', coverage: 'Central Plains' },
  { id: 'WV', name: 'West Virginia', city: 'Charleston', address: '306 Mountain Pkwy, Charleston, WV', phone: '(304) 555-0151', availability: 'Mile-wise service', coverage: 'Appalachia' },
  { id: 'ID', name: 'Idaho', city: 'Boise', address: '177 Riverbend Dr, Boise, ID', phone: '(208) 555-0162', availability: 'Precision routing', coverage: 'Mountain West' },
  { id: 'HI', name: 'Hawaii', city: 'Honolulu', address: '500 Island Way, Honolulu, HI', phone: '(808) 555-0190', availability: 'Ocean freight ready', coverage: 'Pacific' },
  { id: 'NH', name: 'New Hampshire', city: 'Manchester', address: '31 Granite St, Manchester, NH', phone: '(603) 555-0140', availability: 'New England lanes', coverage: 'Tri-state' },
  { id: 'ME', name: 'Maine', city: 'Portland', address: '400 Harborview Rd, Portland, ME', phone: '(207) 555-0180', availability: 'Coastal pickup', coverage: 'East Coast' },
  { id: 'RI', name: 'Rhode Island', city: 'Providence', address: '74 Bay St, Providence, RI', phone: '(401) 555-0113', availability: 'Quick quote', coverage: 'Northeast' },
  { id: 'MT', name: 'Montana', city: 'Billings', address: '216 Big Sky Ave, Billings, MT', phone: '(406) 555-0146', availability: 'Rugged ready', coverage: 'Northern Rockies' },
  { id: 'DE', name: 'Delaware', city: 'Wilmington', address: '122 First State Dr, Wilmington, DE', phone: '(302) 555-0158', availability: 'Fast lane options', coverage: 'Mid-Atlantic' },
  { id: 'SD', name: 'South Dakota', city: 'Sioux Falls', address: '409 Prairie Ave, Sioux Falls, SD', phone: '(605) 555-0178', availability: 'Safe transit', coverage: 'Northern Plains' },
  { id: 'ND', name: 'North Dakota', city: 'Fargo', address: '333 Red River Rd, Fargo, ND', phone: '(701) 555-0184', availability: 'Seasonal support', coverage: 'Northern Plains' },
  { id: 'AK', name: 'Alaska', city: 'Anchorage', address: '999 Glacier Hwy, Anchorage, AK', phone: '(907) 555-0150', availability: 'Arctic-ready', coverage: 'Alaska routes' }
];

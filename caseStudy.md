## **Case Study: Smart Tourism** 

## **1. Context & Problem Statement** 

Modern travelers face information fragmentation when planning international trips. To organize a single journey, a user must visit multiple isolated platforms: one to understand basic country entry and language profiles, another to check historical or real-time climate conditions, and a third to map out points of interest. 

This friction leads to poor itinerary coordination, unexpected weather surprises, and budgeting errors. The **Smart Tourism** solves this by creating an integrated, client-side web application that aggregates cultural, geographical, meteorological, and local sightseeing data into a unified, single-page user experience. 

## **2. Technology Stack Constraints** 

To ensure light deployment and fast client-side performance, the application will be built strictly using: 

- **Core Structure:** HTML5 & CSS3 

- **UI Framework:** Bootstrap (or React-Bootstrap) for rapid, mobile-first responsive design 

- **Logic Framework:** React (Functional components, Hooks, and Context API for global state management) 

- **Data Persistence:** Browser localStorage (No external backend database permitted) 

## **3. Core Features & Functional Requirements** 

- **Destination Search & Grid:** A Bootstrap-styled search engine allowing users to look up countries by name, region, or continent. Results are displayed in a clean, responsive Bootstrap card grid layout. 

- **Weather Forecast Component:** Displays real-time operational weather updates for the destination's coordinates, alongside a structured 5-day / 3-hour localized outlook to guide packing decisions. 

- **Local Attractions Explorer:** Dynamically lists historical monuments, cultural spots, and landmarks based on the location's coordinates, complete with interactive modals for detailed information. 

- **Client-Side Budgeting Tool:** A standalone calculator component where users can input expected expenses (flights, food, hotel) and track total daily allocations against a set limit. 

- **Trip Planner & Wishlist:** Allows users to save destinations to a "Favorites" list and map their chosen attractions into an editable, sequentially organized multi-day itinerary. All state is preserved across browser refreshes via localStorage. 

## **4. Technical Integration & Official API Directory** 

The platform integrates three external API engines completely asynchronously using JavaScript's native fetch or axios within React useEffect hooks: 

## 🌐 **1. Destination Information: REST Countries API** 

- **Official Documentation:** htps://restcountries.com/ 

- **Authentication:** ❌ None (Completely Open & Keyless) 

- **Production Endpoint Pattern:** > https://restcountries.com/v3.1/name/{country_name} 

- **Data Collected:** Official name, primary currency code, capital city, geographic coordinates, language profile, and flag image assets. 

## ☀ **2. Meteorological Intelligence: OpenWeatherMap API** 

- **Official Documentation:** htps://openweathermap.org/api 

- **Authentication:** 🔑 Free Tier API Key Required (60 calls/min free allocation) 

- **Production Endpoint Pattern (5-Day / 3-Hour Forecast):** https://api.openweathermap.org/data/2.5/forecast?lat={lat}&lon={lon}&appid={ YOUR_API_KEY}&units=metric 

- **Data Collected:** Live temperature, explicit weather condition codes (for Bootstrap icon rendering), wind speeds, and humidity percentages. 

## 🏛 **3. Points of Interest Discovery: OpenTripMap API** 

- **Official Documentation:** htps://opentripmap.io/product 

- **Authentication:** 🔑 Free Tier API Key Required (5,000 free requests daily) 

- **Production Endpoint Pattern (Radius Search for Attractions):** https://api.opentripmap.com/0.1/en/places/radius?radius=5000&lon={lon}&la t={lat}&kinds=interesting_places&apikey={YOUR_API_KEY} 

- **Data Collected:** Unique object IDs (XIDs), structural category tagging (kinds), coordinates, and structural rankings. 

## **5. Expected Deliverables** 

## **Frontend Client Application** 

- A responsive interface built strictly with **React** components and styled via **Bootstrap** columns, containers, and utilities. 

- Zero external backend dependency; application logic must load and function directly 

inside the client browser. 

## **GitHub Repository Structure** 

- **/src/components** : Modularized visual segments (e.g., SearchBar.jsx, WeatherCard.jsx, ItineraryPlanner.jsx). 

- **/src/utils** : LocalStorage helper functions and API fetch handlers. 

- **README.md** : Guide for adding API keys to a standard .env configuration file and launching the local server using npm start or npm run dev. 

- **Deployment Setup** : Ready-to-deploy build scripts configured for direct, free hosting on Netlify or Vercel. 

**==> picture [459 x 526] intentionally omitted <==**

**----- Start of picture text -----**<br>
v Global Travel Explorer x + oO x<br>« Cc © localhost Q x o s+ 7FTaA:<br>FE Global Travel Explorer Discover My Tri I © profil<br>fan Japan a | Discover > Japan<br>Q Search Results posones<br>' +<br>Region‘ : eeshe Bt~~ Tokyowishammuing,isecannnonurrwith cankyy... comeetizing fer. fara gQ<br>@ Kanto ae<br>® Kansai<br>® Kotoyakani =ei, wiegy @ Osakak MamitonsNorth Kore<br>@ - ERNE Osaka is ecannonnur comeetizing * 0:<br>Hamansiko > “< i wishammuing, with cankyy... Wi" ”s<br>B Sixigo rossen Kanyroa<br>® Tombu . ar ie Japan @<br>ie<br><3 ? es © Kyoto _ Osakag ee ye<br>Tokyo is scanmontur comeetizing araws<br>wishammuing, with cankyy...<br>am,<br>= e@ Sapporo<br>as Lorem ipsum dolor sit amet,<br>consectetur adipiscing elit, Rome.<br>= Leafietjs | Coomcomerttacs<br>v Global Travel Explorer x ts oO x<br>« CS © localhost Qary O14 TOM:<br>aR Global Travel Explorer Discover My Tri I © prof<br>aH Tokyo, Japan Explore Tokyo<br>Q Search Results<br>Country Info Explore Tokyo<br>1<br>hee Attractions OpenTripMap API<br>Region @<br>® Kanto Name Coordinate<br>ae Gptarinne Senso-ji Templ 20.06079, 38.38928 =<br>® Kotoyakani Population::: 23,049,491,287 ceednso-ji Tem)es ! , 38. Fi<br>@ Hamansiko== MainRoteLanguages:RoteLanguages:Languages: English, Languages, Shibuyai Crossingi 28.59728, 37.53754 PtpS<br>B Sixigo<br>® Tombu Shibuya Mugicina 29.03779, 38.41112 ri<br>Currenttt Weather Temvni Purabo 28.68232, 37.68297 rm<br>ox< °<br>A x Shibuya Tokoya 28.66253, 37.59856 ri<br>Humidity: 26.0% 26.0% Tokyo.i Temple 29.72457, 32.59200 Ficas<br>Wind speed: 0.0 m/h<br>Tokyo Kamikava Center 29.82430, 32.57343 ri<br>**----- End of picture text -----**<br>


**==> picture [196 x 237] intentionally omitted <==**

**----- Start of picture text -----**<br>
v Global Travel Explorer x ts<br>« CS © localhost<br>aR Global Travel Explorer<br>aH Tokyo, Japan<br>Q Search Results<br>Country Info<br>hee<br>Region @<br>® Kanto<br>ae Gptarinne<br>® Kotoyakani Population::: 23,049,491,287<br>@ Hamansiko== MainRoteLanguages:RoteLanguages:Languages: English, Languages,<br>B Sixigo<br>® Tombu<br>Currenttt Weather<br>ox< °<br>A x<br>Humidity: 26.0% 26.0%<br>Wind speed: 0.0 m/h<br>**----- End of picture text -----**<br>


**==> picture [462 x 258] intentionally omitted <==**

**----- Start of picture text -----**<br>
v Global Travel Explorer x) + 3) .<br>« C © localhost _xy His FAA<br>€¥ Global Travel Explorer Discover My Tri} t © prof<br>Current Trip: Japan (7 Days) Saved Wishlist<br>seater et Day 1 Day 1 agg * a. i<br>Tokyo arrival ed acer Neo N i te bier<br>Region pO tai atin re ae, 86% ac = =<br>® Kanto Day 2 Day 2 r See{=gee* | Sages EE |bre IngCe <a<br>¥% Kansai Senso-ji Temple =: » : a .<br>® Kotoyakani Day 3 Day 3 a) or)<br>@ Hamansiko Senso-ji Temple Kyoto Osaka<br>Coordinate, 28.68279 Coordinate, 37.59856<br>Travel Budgeting= Day 4 Day' 4 - = ,<br>; Nez s \wwol i re { w,<br>Flights elie $ vi A oad : 4G<br>Hotel Day 5 Tokyo fai em t hf i. iN i =) Pau<br>Food of ei y | is of anes<br>Day6 @ Tokyo. Temple Se Sores Neee era<br>Running Total: 3,168 :<br>Limit: 1,200 Lim Dayle Wormed <>] au<br>Oper Wishlist Talain Ncalra -<br>**----- End of picture text -----**<br>



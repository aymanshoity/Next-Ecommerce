"use client"
import React, { useState } from 'react'
import countryListData from '../../../../../country_state_city.json'

type Country = {
  id: string | number;
  name: string;
  iso2: string;
  states?: State[];
};

type State = {
  id: string | number;
  name: string;
  iso2: string;
};
type City = {
  id: string | number;
  name: string;
  iso2: string;
};

const countryList: Country[] = countryListData as Country[];
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

function Test() {
  const [selectedCountryId, setSelectedCountryId] = useState<string | number | null>(null);
  const [selectedState, setSelectedState] = useState(null);
 console.log(selectedState)

  // ✅ Derived state
  const selectedCountryObj = countryList.find(
    (country) => country.id === selectedCountryId
  );
 

  return (
    <div className="space-y-4">
      {/* Country Select */}
      <Select
        onValueChange={(value) => {
          const selected = JSON.parse(value);
          console.log('Selected Country:', selected);
          setSelectedCountryId(selected.id);
        }}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select a country" />
        </SelectTrigger>

        <SelectContent className="w-full">
          {countryList?.map((country) => (
            <SelectItem
              key={country.id}
              value={JSON.stringify({ id: country.id })}
            >
              {country.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* State Select */}
      <Select
        onValueChange={(value) => {
          const selected = JSON.parse(value);
          console.log("Selected State", selected);
          setSelectedState(selected?.state);
        }}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select a state" />
        </SelectTrigger>

        <SelectContent className="w-full">
          {selectedCountryObj?.states?.map((state) => (
            <SelectItem
              key={state.id}
              value={JSON.stringify({ state})}
            >
              {state.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Optional third select (if needed) */}
      <Select>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select a city" />
        </SelectTrigger>

        <SelectContent className="w-full">
          {selectedState?.cities?.map((country) => (
            <SelectItem
              key={country.id}
              value={JSON.stringify({ name: country.name, iso2: country.iso2 })}
            >
              {country.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export default Test;

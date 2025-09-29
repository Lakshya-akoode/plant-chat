document.addEventListener("DOMContentLoaded", () => {

/**************password-eye-slash***************/
const locationData = {
    "USA": {
        "California": ["Los Angeles", "San Diego"],
        "New York": ["New York City", "Buffalo"]
    },
    "India": {
        "Maharashtra": ["Mumbai", "Pune"],
        "Delhi": ["New Delhi", "Dwarka"]
    },
    "Canada": {
        "Ontario": ["Toronto", "Ottawa"],
        "British Columbia": ["Vancouver", "Victoria"]
    },
    "Australia": {
        "New South Wales": ["Sydney", "Newcastle"],
        "Victoria": ["Melbourne", "Geelong"]
    },
    "UK": {
        "England": ["London", "Manchester"],
        "Scotland": ["Edinburgh", "Glasgow"]
    }
};


const countrySelect = document.querySelector('select[name="country"]');
const stateSelect = document.querySelector('select[name="state"]');
const citySelect = document.querySelector('select[name="city"]');

// Apply Choices.js
const countryChoices = new Choices(countrySelect, { searchEnabled: true });
const stateChoices = new Choices(stateSelect, { searchEnabled: true });
const cityChoices = new Choices(citySelect, { searchEnabled: true });

// When country changes → populate states
countrySelect.addEventListener('change', function() {
    const selectedCountry = this.value;
    stateChoices.clearStore();
    cityChoices.clearStore();

    if (locationData[selectedCountry]) {
        stateChoices.setChoices(
            Object.keys(locationData[selectedCountry]).map(state => ({ value: state, label: state })),
            'value',
            'label',
            true
        );
    }
});

// When state changes → populate cities
stateSelect.addEventListener('change', function() {
    const selectedCountry = countrySelect.value;
    const selectedState = this.value;
    cityChoices.clearStore();

    if (locationData[selectedCountry] && locationData[selectedCountry][selectedState]) {
        cityChoices.setChoices(
            locationData[selectedCountry][selectedState].map(city => ({ value: city, label: city })),
            'value',
            'label',
            true
        );
    }
});



  //  const niceSelects = document.querySelectorAll(".niceselect");

  // if (niceSelects.length > 0) {
  //   niceSelects.forEach(select => {
  //     if (typeof window.jQuery !== "undefined" && typeof jQuery(select).niceSelect === "function") {
  //       jQuery(select).niceSelect(); 
  //     }
  //   });
  // }

});


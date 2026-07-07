const sampleDataOne = {

    workerName: "Madeleine Willson",

    workerAppId: "712041",

    claimNumber: "20042047",

    submittedDate: "March 28, 2024 20:43",

    prescriptionDrugs: [

        {

            drugName: "Naproxen",

            purchaseDate: "February 28, 2024",

            prescriptionDate: "February 29, 2024",

            provider: "Dr. Best",

            amount: "$20.00"

        }

    ],

    otcDrugs: [

        {

            drugName: "Advil",

            purchaseDate: "March 28, 2024",

            amount: "$8.00",

            seller: "Shoppers Drug Mart",

            reason: "Pain"

        }

    ],

    medicalSupplies: [

        {

            item: "Tensor",

            date: "February 28, 2024",

            prescribed: "Yes",

            amount: "$10.00",

            seller: "Shoppers Drug Mart"

        }

    ],

    parking: [

        {

            address: "333 St Mary Ave, Winnipeg",

            date: "March 28, 2024",

            amount: "$10.00",

            meterUsed: "Yes",

            meterNumber: "12245"

        }

    ],

    mileage: [

        {

            healthcare: "HSC, 820 Sherbrook St",

            workplace: "WCB, 333 Broadway",

            distance: "20 km"

        }

    ],

    taxi: [

        {

            appointment: "March 28, 2024",

            start: "HSC Winnipeg Women's Hospital",

            healthcare: "665 William Ave",

            mode: "Bus",

            fare: "$3.00"

        },

        {

            appointment: "March 27, 2024",

            start: "25 Furby St",

            healthcare: "440 Edmonton St",

            mode: "Taxi",

            fare: "$15.00"

        }

    ]

};



const sampleDataTwo = {

    workerName: "John Smith",

    workerAppId: "845623",

    claimNumber: "30052491",

    submittedDate: "April 14, 2024 11:10",

    prescriptionDrugs: [

        {

            drugName: "Ibuprofen",

            purchaseDate: "April 01, 2024",

            prescriptionDate: "April 01, 2024",

            provider: "Dr. Allen",

            amount: "$18.00"

        },

        {

            drugName: "Vitamin D",

            purchaseDate: "April 02, 2024",

            prescriptionDate: "April 02, 2024",

            provider: "Dr. Allen",

            amount: "$15.00"

        }

    ],

    otcDrugs: [

        {

            drugName: "Tylenol",

            purchaseDate: "April 03, 2024",

            amount: "$10.00",

            seller: "Walmart",

            reason: "Headache"

        }

    ],

    medicalSupplies: [

        {

            item: "Knee Brace",

            date: "April 04, 2024",

            prescribed: "Yes",

            amount: "$40.00",

            seller: "Medical Store"

        }

    ],

    parking: [

        {

            address: "Health Centre",

            date: "April 05, 2024",

            amount: "$6.00",

            meterUsed: "No",

            meterNumber: "-"

        }

    ],

    mileage: [

        {

            healthcare: "City Hospital",

            workplace: "ABC Company",

            distance: "45 km"

        }

    ],

    taxi: [

        {

            appointment: "April 07, 2024",

            start: "Downtown",

            healthcare: "City Hospital",

            mode: "Taxi",

            fare: "$25.00"

        }

    ]

};



let currentData = sampleDataOne;
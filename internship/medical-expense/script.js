function createHeader(pageNumber, totalPages) {

    return `

    <div class="headerTop">

        <div class="address">

            <strong>333 Broadway</strong><br>

            Winnipeg, MB R3C 4W3<br>

            Phone: (204) 954-4321<br>

            Toll Free: 1-855-954-4321<br>

            wcb.mb.ca

        </div>

        <div class="logo">

            WCB

        </div>

    </div>

    <div style="margin-top:15px;font-size:13px;display:flex;justify-content:space-between;">

        <span>
            Worker App ID: ${currentData.workerAppId}
        </span>

        <span>
            Submitted: ${currentData.submittedDate}
        </span>

    </div>

    `;

}



function createFooter(page,total){

    return `

        <span>

            Page ${page} of ${total}

        </span>

    `;

}



function renderTable(id,data,columns){

    const tbody=document.getElementById(id);

    tbody.innerHTML="";

    data.forEach(item=>{

        let row="<tr>";

        columns.forEach(col=>{

            row+=`<td>${item[col] ?? ""}</td>`;

        });

        row+="</tr>";

        tbody.innerHTML+=row;

    });

}



function renderDocument(){

    document.getElementById("workerName").innerHTML=currentData.workerName;

    document.getElementById("claimNumber").innerHTML=currentData.claimNumber;



    document.getElementById("header").innerHTML=createHeader(1,2);

    document.getElementById("header2").innerHTML=createHeader(2,2);



    document.getElementById("footer1").innerHTML=createFooter(1,2);

    document.getElementById("footer2").innerHTML=createFooter(2,2);



    renderTable(

        "prescriptionBody",

        currentData.prescriptionDrugs,

        [

            "drugName",

            "purchaseDate",

            "prescriptionDate",

            "provider",

            "amount"

        ]

    );



    renderTable(

        "otcBody",

        currentData.otcDrugs,

        [

            "drugName",

            "purchaseDate",

            "amount",

            "seller",

            "reason"

        ]

    );



    renderTable(

        "medicalBody",

        currentData.medicalSupplies,

        [

            "item",

            "date",

            "prescribed",

            "amount",

            "seller"

        ]

    );



    renderTable(

        "parkingBody",

        currentData.parking,

        [

            "address",

            "date",

            "amount",

            "meterUsed",

            "meterNumber"

        ]

    );



    renderTable(

        "mileageBody",

        currentData.mileage,

        [

            "healthcare",

            "workplace",

            "distance"

        ]

    );



    renderTable(

        "taxiBody",

        currentData.taxi,

        [

            "appointment",

            "start",

            "healthcare",

            "mode",

            "fare"

        ]

    );

}



function loadSampleOne(){

    currentData=sampleDataOne;

    renderDocument();

}



function loadSampleTwo(){

    currentData=sampleDataTwo;

    renderDocument();

}



function downloadPDF(){

    const element=document.getElementById("document");



    const options={

        margin:0,

        filename:"Medical_Travel_Request.pdf",

        image:{

            type:"jpeg",

            quality:1

        },

        html2canvas:{

            scale:2

        },

        jsPDF:{

            unit:"mm",

            format:"a4",

            orientation:"portrait"

        }

    };



    html2pdf()

    .set(options)

    .from(element)

    .save();

}



renderDocument();
const eidDays = document.getElementById("number-of-days")
const eidHours = document.getElementById("number-of-hours")
const eidMiniutes = document.getElementById("number-of-minutes")
const eidSeconds = document.getElementById("number-of-seconds")
const eidPassed = document.getElementById("days")
const islamicDate = document.getElementById("islamic-date-text")
const gregDate = document.getElementById("greg-date-text");
const sehriTime = document.getElementById("sehri-time-actual")
const iftariTime = document.getElementById("iftari-time-actual")
const rozaDuration = document.getElementById("roza-duration")
const prayerFajr = document.getElementById("fajr-time")
const prayerZohr = document.getElementById("zohr-time")
const prayerAsr = document.getElementById("asr-time")
const prayerMagrib = document.getElementById("magrib-time")
const prayerIsha = document.getElementById("isha-time")
const searchInputVal = document.getElementById("search-bar-value");
const selectOption = document.getElementById("select-count")
const imagesArray = document.getElementsByClassName("imageslide")
const narrationOfFestival = document.getElementById("last-narration")

let startingImage = 1;
const imageSlider = (start) => {
    if (start > imagesArray.length) {
        startingImage = 1;
    }
    else if (start < 1) {
        startingImage = imagesArray.length;
    }
    for (let i = 0; i < imagesArray.length; i++) {
        imagesArray[i].style.display = "none"
    }
    imagesArray[startingImage - 1].style.display = "block"
}
setInterval(() => {
    startingImage++
    imageSlider(startingImage);
}, 1000);

let countDownInterval;
const countDownEvent = (year, month, date) => {
    clearInterval(countDownInterval)
    countDownInterval =  setInterval(() => {
    let todayms = new Date().getTime()
    let eidms = new Date(year, month, date).getTime()
    let diff = eidms - todayms;
    let diffSeconds = Math.floor(diff / 1000)
    // console.log(diffSeconds)
    if (diff <= 0) {
        clearInterval(countDownInterval)
        eidPassed.innerHTML = "Eid 2026 is Passed"
        eidPassed.style.fontSize = "50px"
    }
    else {
        const days = Math.floor(diffSeconds / (60 * 60 * 24))
        diffSeconds = diffSeconds - (days * 60 * 60 * 24)
        const hours = Math.floor(diffSeconds / (60 * 60))
        diffSeconds = diffSeconds - (hours * 60 * 60)
        const minutes = Math.floor(diffSeconds / (60))
        diffSeconds = diffSeconds - (minutes * 60)
        const seconds = diffSeconds
        eidDays.innerHTML = days;
        eidHours.innerHTML = hours;
        eidMiniutes.innerHTML = minutes;
        eidSeconds.innerHTML = seconds;
    }
}, 1000)
}
const getValue = () => {
    if(selectOption.value == "Count Down to 1st Muharram 2026"){
        countDownEvent(2026, 5, 16);
        narrationOfFestival.innerHTML = "Remaining Until 1st Muharram 2026 (Expected 16-06-2026)"
    }
    else if(selectOption.value == "Count Down to 9th Muharram 2026"){
        countDownEvent(2026, 5, 24)
        narrationOfFestival.innerHTML = "Remaining Until 9th Muharram (Expected 24-06-2026)"
    }
    else if(selectOption.value == "Count Down to 12 Rabi Ul Awwal 2026"){
        countDownEvent(2026, 7, 25)
        narrationOfFestival.innerHTML = "Remaining Until 12 Rabi Ul Awwal 2026 (Expected 25-08-2026)"
    }
    else if(selectOption.value == "Count Down to Day Of Arafah 2026"){
        countDownEvent(2026, 4, 26)
        narrationOfFestival.innerHTML = "Remaining Until Day Of Arafah 2026 (Expected 25-08-2026)"
    }
    else if(selectOption.value == "Count Down to Eid-ul-Adha 2026"){
        countDownEvent(2026, 4, 27);
        narrationOfFestival.innerHTML = "Remaining Until Eid-ul-Adha 2026 (Expected 27-05-2026)"
    }
    else{
        countDownEvent(2026, 2, 21)
        narrationOfFestival.innerHTML = "Remaining Until Eid-ul-Fitr 2026 (Expected 21-03-2026)"
    }
}
getValue()
selectOption.onchange = getValue
const apiData = async (fastingUrl) => {
    try {
        const apiUrl = fastingUrl
        const apiData = (await fetch(apiUrl)).json();
        const res = await apiData;
        islamicDate.innerHTML = res.data.fasting[0].hijri_readable;
        const daysArray = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
        const monthArray = ["January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"]
        const fullDateApi = new Date(res.data.fasting[0].date);
        const fullDateActual = fullDateApi.getDate() + " " + monthArray[fullDateApi.getMonth()] + " " + fullDateApi.getFullYear() + ", " + daysArray[fullDateApi.getDay()]
        gregDate.innerHTML = fullDateActual
        sehriTime.innerHTML = res.data.fasting[0].time.sahur + " A.M"
        const iftari24HourTime = res.data.fasting[0].time.iftar
        const iftari12HourTime = new Date(`1970-01-01T${iftari24HourTime}:00`).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
        iftariTime.innerHTML = iftari12HourTime
        rozaDuration.innerHTML = "The Duration of Roza is " + res.data.fasting[0].time.duration
    } catch (error) {
        apiData(fastUrl)
    }
}
const fastUrl = `https://islamicapi.com/api/v1/fasting/?lat=24.8607&lon=67.0011&api_key=RQb5f0kgGfPC4dl6xZLM4MsH89QctLXAQe49NJLIUv8yC31U`

apiData(fastUrl);

const apiDataNew = async (prayersUrl) => {
    try {
        const apiUrl = prayersUrl
        const apiData = (await fetch(apiUrl)).json();
        const res = await apiData;
        // console.log(res)
        prayerFajr.innerHTML = new Date(`1970-01-01T${res.data.times.Fajr}:00`).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
        prayerZohr.innerHTML = new Date(`1970-01-01T${res.data.times.Dhuhr}:00`).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
        prayerAsr.innerHTML = new Date(`1970-01-01T${res.data.times.Asr}:00`).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
        prayerMagrib.innerHTML = new Date(`1970-01-01T${res.data.times.Maghrib}:00`).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
        prayerIsha.innerHTML = new Date(`1970-01-01T${res.data.times.Isha}:00`).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })

    } catch (error) {
        apiDataNew(prayerUrl)
    }
}
const prayerUrl = `https://islamicapi.com/api/v1/prayer-time/?lat=24.8607&lon=67.0011&method=3&school=1&api_key=RQb5f0kgGfPC4dl6xZLM4MsH89QctLXAQe49NJLIUv8yC31U`
apiDataNew(prayerUrl);


const userDate = () => {
    let fastUrl;
    let prayerUrl;
    if (!searchInputVal.value) {
        fastUrl = `https://islamicapi.com/api/v1/fasting/?lat=24.8607&lon=67.0011&api_key=RQb5f0kgGfPC4dl6xZLM4MsH89QctLXAQe49NJLIUv8yC31U`
        prayerUrl = `https://islamicapi.com/api/v1/prayer-time/?lat=24.8607&lon=67.0011&method=3&school=1&api_key=RQb5f0kgGfPC4dl6xZLM4MsH89QctLXAQe49NJLIUv8yC31U`
    }
    else {
        fastUrl = `https://islamicapi.com/api/v1/fasting/?lat=24.8607&lon=67.0011&date=${searchInputVal.value}&api_key=RQb5f0kgGfPC4dl6xZLM4MsH89QctLXAQe49NJLIUv8yC31U`
        prayerUrl = `https://islamicapi.com/api/v1/prayer-time/?lat=24.8607&lon=67.0011&method=3&school=1&date=${searchInputVal.value}&api_key=RQb5f0kgGfPC4dl6xZLM4MsH89QctLXAQe49NJLIUv8yC31U`
    }
    apiData(fastUrl);
    apiDataNew(prayerUrl)
    searchInputVal.value = ""
}
let QiartImage = document.querySelectorAll(".QiratImage");
let QiratName = document.querySelector(".Text-Sudesh");
let audioPlayer = document.querySelector(".audioPlayer");
let Play = document.querySelector("#Play");
let Next = document.querySelector("#Next");
let qaribtn = document.querySelectorAll(".qari");
let cards = document.querySelectorAll(".box1, .box2");
let Previous = document.querySelector("#Previous");
let Range_Footer = document.querySelector(".Range-Footer");
let firstP = document.querySelector(".firstP");
let secondp = document.querySelector(".secondp");
let Back_Ten_Seond = document.querySelector("#Back-Ten-Seond");
let Forword_Ten_Second = document.querySelector("#Forword-Ten-Second");
let FtImage = document.querySelector(".Ft-Image");
let FtText = document.querySelector(".Ft-Text");
let Surah = document.querySelector(".Surah");
let ftSurah = document.querySelector(".ft-Surah");
let LeftSearch = document.querySelector(".Serach-input-Left");
let rightSearch = document.querySelector(".Serach-input-Right");
let speakrRange = document.querySelector(".speakr-range");
let Heart = document.querySelector(".Heart");
let HomeBtn = document.querySelector(".home");
let AboutUsBtn = document.querySelector(".about-us");
let FavListBtn = document.querySelector(".Favourit-List");
let HomePage = document.querySelector("#homePage");
let FavListPage = document.querySelector("#favListPage");
let AboutUsPage = document.querySelector("#AboutUsPage");
let FooterPage = document.querySelector(".FooterPage");
let favCount = document.querySelector("#favCount");
let DarkModeBtn = document.querySelector(".Dark-Light_Mode");
let favListPage = document.querySelector("#favListPage");

const Qirat = [
{
    number : "Surah Number 01",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Fatiha",
    audio : "Sudesh/Al-Fatiha.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 02",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Baqrah",
    audio : "Sudesh/Al-Baqrah.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 03",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-'Imran",
    audio : "Sudesh/Al-'Imran.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 04",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah An-Nisa'",
    audio : "Sudesh/An-Nisa'.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 05",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Ma'idah",
    audio : "Sudesh/Al-Ma'idah.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 06",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-An'am",
    audio : "Sudesh/Al-An'am.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 07",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-A'raf",
    audio : "Sudesh/Al-A'raf.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 08",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Anfal",
    audio : "Sudesh/Al-Anfal.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 09",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah At-Taubah",
    audio : "Sudesh/At-Taubah.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 10",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Yunus",
    audio : "Sudesh/Yunus.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 11",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Hud",
    audio : "Sudesh/Hud.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 12",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Yusuf",
    audio : "Sudesh/Yusuf.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 13",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Ar-Ra'd",
    audio : "Sudesh/Ar-Ra'd.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 14",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Ibrahim",
    audio : "Sudesh/Ibrahim.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 15",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Hijr",
    audio : "Sudesh/Al-Hijr.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 16",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah An-Nahl",
    audio : "Sudesh/An-Nahl.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 17",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Isra",
    audio : "Sudesh/Al-Isra.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 18",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Kahf",
    audio : "Sudesh/Al-Kahf.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 19",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Maryam",
    audio : "Sudesh/Maryam.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 20",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Ta-Ha",
    audio : "Sudesh/Ta-Ha.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 21",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Anbiya'",
    audio : "Sudesh/Al-Anbiya'.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 22",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Hajj",
    audio : "Sudesh/Al-Hajj.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 23",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Mu'minun",
    audio : "Sudesh/Al-Mu'minun.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 24",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah An-Nur",
    audio : "Sudesh/An-Nur.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 25",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Furqan",
    audio : "Sudesh/Al-Furqan.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 26",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Ash-shu'ara'",
    audio : "Sudesh/Ash-shu'ara'.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 27",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah An-Naml",
    audio : "Sudesh/An-Naml.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 28",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Qasas",
    audio : "Sudesh/Al-Qasas.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 29",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-'Ankabut",
    audio : "Sudesh/Al-'Ankabut.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 30",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Ar-Rum",
    audio : "Sudesh/Ta-Ha.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 31",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Luqman",
    audio : "Sudesh/Luqman.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 32",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah As-Sajdah",
    audio : "Sudesh/As-Sajdah.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 33",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Ahzab",
    audio : "Sudesh/Al-Ahzab.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 34",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Saba'",
    audio : "Sudesh/Saba'.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 35",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Fatir",
    audio : "Sudesh/Fatir.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 36",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Yasin",
    audio : "Sudesh/Yasin.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 37",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah As-Saffat",
    audio : "Sudesh/As-Saffat.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 38",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah sad",
    audio : "Sudesh/sad.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 39",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Az-Zumr",
    audio : "Sudesh/Az-Zumr.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 40",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Ghafir",
    audio : "Sudesh/Ghafir.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 41",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Fussilat",
    audio : "Sudesh/Fussilat.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 42",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Ash-Shura",
    audio : "Sudesh/Ash-Shura.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 43",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Az-Zukhruf",
    audio : "Sudesh/Az-Zukhruf.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 44",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Ad-Dhukhan",
    audio : "Sudesh/Ad-Dhukhan.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 45",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-jathiyah",
    audio : "Sudesh/Al-jathiyah.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 46",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Ahqaf",
    audio : "Sudesh/Al-Ahqaf.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 47",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Muhammad",
    audio : "Sudesh/Muhammad.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 48",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Fath",
    audio : "Sudesh/Al-Fath.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 49",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Hujurat",
    audio : "Sudesh/Al-Hujurat.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 50",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Qaf",
    audio : "Sudesh/Qaf.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 51",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Ad-Dhariyat",
    audio : "Sudesh/Ad-Dhariyat.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 52",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah At-Tur",
    audio : "Sudesh/At-Tur.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 53",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah An-Najm",
    audio : "Sudesh/An-Najm.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 54",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Qamar",
    audio : "Sudesh/Al-Qamar.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 55",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Ar-Rahman",
    audio : "Sudesh/Ar-Rahman.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 56",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Waqi'ah",
    audio : "Sudesh/Al-Waqi'ah.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 57",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Hadid",
    audio : "Sudesh/Al-Hadid.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 58",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Mujadilah",
    audio : "Sudesh/Al-Mujadilah.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 59",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Hashr",
    audio : "Sudesh/Al-Hashr.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 60",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Mumtahinah",
    audio : "Sudesh/Al-Mumtahinah.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 61",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah As-Saff",
    audio : "Sudesh/As-Saff.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 62",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Jumu'ah",
    audio : "Sudesh/Al-Jumu'ah.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 63",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Munafiqun",
    audio : "Sudesh/Al-Munafiqun.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 64",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah At-Taghabun",
    audio : "Sudesh/At-Taghabun.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 65",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah At-Talaq",
    audio : "Sudesh/At-Talaq.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 66",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah At-Tahrim",
    audio : "Sudesh/At-Tahrim.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 67",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Mulk",
    audio : "Sudesh/Al-Mulk.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 68",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Qalam",
    audio : "Sudesh/Al-Qalam.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 69",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Haqqah",
    audio : "Sudesh/Al-Haqqah.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 70",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Ma'arij",
    audio : "Sudesh/Al-Ma'arij.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 71",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Nuh",
    audio : "Sudesh/Nuh.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 72",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Jinn",
    audio : "Sudesh/Al-Jinn.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 73",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Muzzammil",
    audio : "Sudesh/Al-Muzzammil.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 74",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Muddaththir",
    audio : "Sudesh/Al-Muddaththir.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 75",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Qiyamah",
    audio : "Sudesh/Al-Qiyamah.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 76",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Insan",
    audio : "Sudesh/Al-Insan.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 77",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Mursalat",
    audio : "Sudesh/Al-Mursalat.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 78",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah An-Naba'",
    audio : "Sudesh/An-Naba'.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 79",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah An-Nazi'at",
    audio : "Sudesh/An-Nazi'at.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 80",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah 'Abasa",
    audio : "Sudesh/'Abasa.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 81",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah At-Takwir",
    audio : "Sudesh/At-Takwir.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 82",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Infitar",
    audio : "Sudesh/Al-Infitar.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 83",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Mutaffin",
    audio : "Sudesh/Al-Mutaffin.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 84",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Inshiqaq",
    audio : "Sudesh/Al-Inshiqaq.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 85",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Buruj",
    audio : "Sudesh/Al-Buruj.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 86",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah At-Tariq",
    audio : "Sudesh/At-Tariq.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 87",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-A'la",
    audio : "Sudesh/Al-A'la.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 88",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Ghashiyah",
    audio : "Sudesh/Al-Ghashiyah.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 89",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Fajr",
    audio : "Sudesh/Al-Fajr.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 90",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Balad",
    audio : "Sudesh/Al-Balad.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 91",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Ash-Shams",
    audio : "Sudesh/Ash-Shams.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 92",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Lail",
    audio : "Sudesh/Al-Lail.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 93",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Ad-Duha",
    audio : "Sudesh/Ad-Duha.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 94",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Ash-Sharh",
    audio : "Sudesh/Ash-Sharh.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 95",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah At-Tin",
    audio : "Sudesh/At-Tin.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 96",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-'Alaq",
    audio : "Sudesh/Al-'Alaq.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 97",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Qadr",
    audio : "Sudesh/Al-Qadr.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 98",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Bayyinah",
    audio : "Sudesh/Al-Bayyinah.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 99",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Zilzal",
    audio : "Sudesh/Al-Zilzal.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 100",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-'Aadiyat",
    audio : "Sudesh/Al-'Aadiyat.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 101",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Qariah",
    audio : "Sudesh/Al-Qariah.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 102",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah At-Takathur",
    audio : "Sudesh/At-Takathur.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 103",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-'Asr",
    audio : "Sudesh/Al-'Asr.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 104",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Humazah",
    audio : "Sudesh/Al-Humazah.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 105",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Fil",
    audio : "Sudesh/Al-Fil.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 106",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Quraish",
    audio : "Sudesh/Quraish.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 107",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Ma'un",
    audio : "Sudesh/Al-Ma'un.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 108",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Kauthar",
    audio : "Sudesh/Al-Kauthar.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 109",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Kafirun",
    audio : "Sudesh/Al-Kafirun.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 110",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah An-Nasr",
    audio : "Sudesh/An-Nasr.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 111",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Masad",
    audio : "Sudesh/Al-Masad.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 112",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Ikhlas",
    audio : "Sudesh/Al-Ikhlas.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 113",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah Al-Falaq",
    audio : "Sudesh/Al-Falaq.mp3",
    image : "Sudesh.png"
},
{
    number : "Surah Number 114",
    name : "Sheikh Abdur Rahman Al Sudesh",
    surah : "Surah An-Nas",
    audio : "Sudesh/An-Nas.mp3",
    image : "Sudesh.png"
},

// Saud Al-Suraim

{
    number : "Surah Number 01",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Fatiha",
    audio : "Suraim/001.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 02",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Baqrah",
    audio : "Suraim/002.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 03",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-'Imran",
    audio : "Suraim/003.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 04",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah An-Nisa'",
    audio : "Suraim/004.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 05",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Ma'idah",
    audio : "Suraim/005.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 06",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-An'am",
    audio : "Suraim/006.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 07",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-A'raf",
    audio : "Suraim/007.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 08",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Anfal",
    audio : "Suraim/008.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 09",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah At-Taubah",
    audio : "Suraim/009.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 10",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Yunus",
    audio : "Suraim/010.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 11",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Hud",
    audio : "Suraim/011.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 12",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Yusuf",
    audio : "Suraim/012.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 13",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Ar-Ra'd",
    audio : "Suraim/013.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 14",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Ibrahim",
    audio : "Suraim/014.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 15",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Hijr",
    audio : "Suraim/015.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 16",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah An-Nahl",
    audio : "Suraim/016.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 17",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Isra",
    audio : "Suraim/017.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 18",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Kahf",
    audio : "Suraim/018.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 19",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Maryam",
    audio : "Suraim/019.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 20",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Ta-Ha",
    audio : "Suraim/020.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 21",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Anbiya'",
    audio : "Suraim/021.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 22",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Hajj",
    audio : "Suraim/022.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 23",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Mu'minun",
    audio : "Suraim/023.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 24",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah An-Nur",
    audio : "Suraim/024.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 25",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Furqan",
    audio : "Suraim/025.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 26",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Ash-shu'ara'",
    audio : "Suraim/026.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 27",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah An-Naml",
    audio : "Suraim/027.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 28",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Qasas",
    audio : "Suraim/028.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 29",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-'Ankabut",
    audio : "Suraim/029.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 30",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Ar-Rum",
    audio : "Suraim/030.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 31",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Luqman",
    audio : "Suraim/031.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 32",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah As-Sajdah",
    audio : "Suraim/032.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 33",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Ahzab",
    audio : "Suraim/033.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 34",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Saba'",
    audio : "Suraim/034.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 35",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Fatir",
    audio : "Suraim/035.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 36",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Yasin",
    audio : "Suraim/036.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 37",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah As-Saffat",
    audio : "Suraim/037.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 38",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah sad",
    audio : "Suraim/038.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 39",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Az-Zumr",
    audio : "Suraim/039.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 40",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Ghafir",
    audio : "Suraim/040.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 41",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Fussilat",
    audio : "Suraim/041.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 42",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Ash-Shura",
    audio : "Suraim/042.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 43",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Az-Zukhruf",
    audio : "Suraim/043.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 44",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Ad-Dhukhan",
    audio : "Suraim/044.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 45",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-jathiyah",
    audio : "Suraim/045.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 46",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Ahqaf",
    audio : "Suraim/046.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 47",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Muhammad",
    audio : "Suraim/047.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 48",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Fath",
    audio : "Suraim/048.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 49",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Hujurat",
    audio : "Suraim/049.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 50",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Qaf",
    audio : "Suraim/050.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 51",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Ad-Dhariyat",
    audio : "Suraim/051.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 52",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah At-Tur",
    audio : "Suraim/052.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 53",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah An-Najm",
    audio : "Suraim/053.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 54",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Qamar",
    audio : "Suraim/054.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 55",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Ar-Rahman",
    audio : "Suraim/055.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 56",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Waqi'ah",
    audio : "Suraim/056.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 57",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Hadid",
    audio : "Suraim/057.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 58",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Mujadilah",
    audio : "Suraim/058.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 59",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah  Al-Hashr",
    audio : "Suraim/059.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 60",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Mumtahinah",
    audio : "Suraim/060.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 61",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah As-Saff",
    audio : "Suraim/061.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 62",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Jumu'ah",
    audio : "Suraim/062.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 63",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Munafiqun",
    audio : "Suraim/063.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 64",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah At-Taghabun",
    audio : "Suraim/064.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 65",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah At-Talaq",
    audio : "Suraim/065.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 66",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah At-Tahrim",
    audio : "Suraim/066.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 67",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Mulk",
    audio : "Suraim/067.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 68",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Qalam",
    audio : "Suraim/068.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 69",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Haqqah",
    audio : "Suraim/069.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 70",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Ma'arij",
    audio : "Suraim/070.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 71",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Nuh",
    audio : "Suraim/071.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 72",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Jinn",
    audio : "Suraim/072.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 73",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Muzzammil",
    audio : "Suraim/073.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 74",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Muddaththir",
    audio : "Suraim/074.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 75",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Qiyamah",
    audio : "Suraim/075.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 76",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Insan",
    audio : "Suraim/076.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 77",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Mursalat",
    audio : "Suraim/077.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 78",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah An-Naba'",
    audio : "Suraim/078.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 79",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah An-Nazi'at",
    audio : "Suraim/079.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 80",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah 'Abasa",
    audio : "Suraim/080.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 81",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah At-Takwir",
    audio : "Suraim/081.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 82",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Infitar",
    audio : "Suraim/082.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 83",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Mutaffin",
    audio : "Suraim/083.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 84",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Inshiqaq",
    audio : "Suraim/084.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 85",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Buruj",
    audio : "Suraim/085.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 86",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah At-Tariq",
    audio : "Suraim/086.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 87",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-A'la",
    audio : "Suraim/087.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 88",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Ghashiyah",
    audio : "Suraim/088.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 89",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Fajr",
    audio : "Suraim/089.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 90",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Balad",
    audio : "Suraim/090.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 91",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Ash-Shams",
    audio : "Suraim/091.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 92",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Lail",
    audio : "Suraim/092.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 93",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Ad-Duha",
    audio : "Suraim/093.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 94",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Ash-Sharh",
    audio : "Suraim/094.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 95",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah At-Tin",
    audio : "Suraim/095.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 96",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-'Alaq",
    audio : "Suraim/096.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 97",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Qadr",
    audio : "Suraim/097.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 98",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Bayyinah",
    audio : "Suraim/098.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 99",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Zilzal",
    audio : "Suraim/099.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 100",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-'Aadiyat",
    audio : "Suraim/100.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 101",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Qariah",
    audio : "Suraim/101.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 102",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah At-Takathur",
    audio : "Suraim/102.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 103",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-'Asr",
    audio : "Suraim/103.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 104",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Humazah",
    audio : "Suraim/104.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 105",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Fil",
    audio : "Suraim/105.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 106",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Quraish",
    audio : "Suraim/106.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 107",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Ma'un",
    audio : "Suraim/107.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 108",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Kauthar",
    audio : "Suraim/108.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 109",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Kafirun",
    audio : "Suraim/109.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 110",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah An-Nasr",
    audio : "Suraim/110.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 111",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Masad",
    audio : "Suraim/111.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 112",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Ikhlas",
    audio : "Suraim/112.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 113",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah Al-Falaq",
    audio : "Suraim/113.mp3",
    image : "Suraim.png"
},
{
    number : "Surah Number 114",
    name : "Sheikh Saud Al Suraim",
    surah : "Surah An-Nas",
    audio : "Suraim/114.mp3",
    image : "Suraim.png"
},

//Sheikh Bandar Balila

{
    number : "Surah Number 01",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Fatiha",
    audio : "Bandar_Balila/001.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 02",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Baqrah",
    audio : "Bandar_Balila/002.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 03",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-'Imran",
    audio : "Bandar_Balila/003.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 04",
    name : "Sheikh Bandar Balila",
    surah : "Surah An-Nisa'",
    audio : "Bandar_Balila/004.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 05",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Ma'idah",
    audio : "Bandar_Balila/005.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 06",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-An'am",
    audio : "Bandar_Balila/006.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 07",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-A'raf",
    audio : "Bandar_Balila/007.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 08",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Anfal",
    audio : "Bandar_Balila/008.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 09",
    name : "Sheikh Bandar Balila",
    surah : "Surah At-Taubah",
    audio : "Bandar_Balila/009.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 10",
    name : "Sheikh Bandar Balila",
    surah : "Surah Yunus",
    audio : "Bandar_Balila/010.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 11",
    name : "Sheikh Bandar Balila",
    surah : "Surah Hud",
    audio : "Bandar_Balila/011.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 12",
    name : "Sheikh Bandar Balila",
    surah : "Surah Yusuf",
    audio : "Bandar_Balila/012.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 13",
    name : "Sheikh Bandar Balila",
    surah : "Surah Ar-Ra'd",
    audio : "Bandar_Balila/013.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 14",
    name : "Sheikh Bandar Balila",
    surah : "Surah Ibrahim",
    audio : "Bandar_Balila/014.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 15",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Hijr",
    audio : "Bandar_Balila/015.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 16",
    name : "Sheikh Bandar Balila",
    surah : "Surah An-Nahl",
    audio : "Bandar_Balila/016.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 17",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Isra",
    audio : "Bandar_Balila/017.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 18",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Kahf",
    audio : "Bandar_Balila/018.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 19",
    name : "Sheikh Bandar Balila",
    surah : "Surah Maryam",
    audio : "Bandar_Balila/019.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 20",
    name : "Sheikh Bandar Balila",
    surah : "Surah Ta-Ha",
    audio : "Bandar_Balila/020.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 21",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Anbiya'",
    audio : "Bandar_Balila/021.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 22",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Hajj",
    audio : "Bandar_Balila/022.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 23",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Mu'minun",
    audio : "Bandar_Balila/023.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 24",
    name : "Sheikh Bandar Balila",
    surah : "Surah An-Nur",
    audio : "Bandar_Balila/024.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 25",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Furqan",
    audio : "Bandar_Balila/025.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 26",
    name : "Sheikh Bandar Balila",
    surah : "Surah Ash-shu'ara'",
    audio : "Bandar_Balila/026.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 27",
    name : "Sheikh Bandar Balila",
    surah : "Surah An-Naml",
    audio : "Bandar_Balila/027.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 28",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Qasas",
    audio : "Bandar_Balila/028.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 29",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-'Ankabut",
    audio : "Bandar_Balila/029.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 30",
    name : "Sheikh Bandar Balila",
    surah : "Surah Ar-Rum",
    audio : "Bandar_Balila/030.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 31",
    name : "Sheikh Bandar Balila",
    surah : "Surah Luqman",
    audio : "Bandar_Balila/031.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 32",
    name : "Sheikh Bandar Balila",
    surah : "Surah As-Sajdah",
    audio : "Bandar_Balila/032.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 33",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Ahzab",
    audio : "Bandar_Balila/033.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 34",
    name : "Sheikh Bandar Balila",
    surah : "Surah Saba'",
    audio : "Bandar_Balila/034.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 35",
    name : "Sheikh Bandar Balila",
    surah : "Surah Fatir",
    audio : "Bandar_Balila/035.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 36",
    name : "Sheikh Bandar Balila",
    surah : "Surah Yasin",
    audio : "Bandar_Balila/036.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 37",
    name : "Sheikh Bandar Balila",
    surah : "Surah As-Saffat",
    audio : "Bandar_Balila/037.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 38",
    name : "Sheikh Bandar Balila",
    surah : "Surah sad",
    audio : "Bandar_Balila/038.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 39",
    name : "Sheikh Bandar Balila",
    surah : "Surah Az-Zumr",
    audio : "Bandar_Balila/039.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 40",
    name : "Sheikh Bandar Balila",
    surah : "Surah Ghafir",
    audio : "Bandar_Balila/040.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 41",
    name : "Sheikh Bandar Balila",
    surah : "Surah Fussilat",
    audio : "Bandar_Balila/041.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 42",
    name : "Sheikh Bandar Balila",
    surah : "Surah Ash-Shura",
    audio : "Bandar_Balila/042.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 43",
    name : "Sheikh Bandar Balila",
    surah : "Surah Az-Zukhruf",
    audio : "Bandar_Balila/043.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 44",
    name : "Sheikh Bandar Balila",
    surah : "Surah Ad-Dhukhan",
    audio : "Bandar_Balila/044.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 45",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-jathiyah",
    audio : "Bandar_Balila/045.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 46",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Ahqaf",
    audio : "Bandar_Balila/046.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 47",
    name : "Sheikh Bandar Balila",
    surah : "Surah Muhammad",
    audio : "Bandar_Balila/047.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 48",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Fath",
    audio : "Bandar_Balila/048.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 49",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Hujurat",
    audio : "Bandar_Balila/049.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 50",
    name : "Sheikh Bandar Balila",
    surah : "Surah Qaf",
    audio : "Bandar_Balila/050.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 51",
    name : "Sheikh Bandar Balila",
    surah : "Surah Ad-Dhariyat",
    audio : "Bandar_Balila/051.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 52",
    name : "Sheikh Bandar Balila",
    surah : "Surah At-Tur",
    audio : "Bandar_Balila/052.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 53",
    name : "Sheikh Bandar Balila",
    surah : "Surah An-Najm",
    audio : "Bandar_Balila/053.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 54",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Qamar",
    audio : "Bandar_Balila/054.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 55",
    name : "Sheikh Bandar Balila",
    surah : "Surah Ar-Rahman",
    audio : "Bandar_Balila/055.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 56",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Waqi'ah",
    audio : "Bandar_Balila/056.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 57",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Hadid",
    audio : "Bandar_Balila/057.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 58",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Mujadilah",
    audio : "Bandar_Balila/058.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 59",
    name : "Sheikh Bandar Balila",
    surah : "Surah  Al-Hashr",
    audio : "Bandar_Balila/059.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 60",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Mumtahinah",
    audio : "Bandar_Balila/060.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 61",
    name : "Sheikh Bandar Balila",
    surah : "Surah As-Saff",
    audio : "Bandar_Balila/061.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 62",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Jumu'ah",
    audio : "Bandar_Balila/062.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 63",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Munafiqun",
    audio : "Bandar_Balila/063.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 64",
    name : "Sheikh Bandar Balila",
    surah : "Surah At-Taghabun",
    audio : "Bandar_Balila/064.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 65",
    name : "Sheikh Bandar Balila",
    surah : "Surah At-Talaq",
    audio : "Bandar_Balila/065.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 66",
    name : "Sheikh Bandar Balila",
    surah : "Surah At-Tahrim",
    audio : "Bandar_Balila/066.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 67",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Mulk",
    audio : "Bandar_Balila/067.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 68",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Qalam",
    audio : "Bandar_Balila/068.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 69",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Haqqah",
    audio : "Bandar_Balila/069.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 70",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Ma'arij",
    audio : "Bandar_Balila/070.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 71",
    name : "Sheikh Bandar Balila",
    surah : "Surah Nuh",
    audio : "Bandar_Balila/071.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 72",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Jinn",
    audio : "Bandar_Balila/072.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 73",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Muzzammil",
    audio : "Bandar_Balila/073.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 74",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Muddaththir",
    audio : "Bandar_Balila/074.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 75",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Qiyamah",
    audio : "Bandar_Balila/075.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 76",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Insan",
    audio : "Bandar_Balila/076.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 77",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Mursalat",
    audio : "Bandar_Balila/077.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 78",
    name : "Sheikh Bandar Balila",
    surah : "Surah An-Naba'",
    audio : "Bandar_Balila/078.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 79",
    name : "Sheikh Bandar Balila",
    surah : "Surah An-Nazi'at",
    audio : "Bandar_Balila/079.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 80",
    name : "Sheikh Bandar Balila",
    surah : "Surah 'Abasa",
    audio : "Bandar_Balila/080.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 81",
    name : "Sheikh Bandar Balila",
    surah : "Surah At-Takwir",
    audio : "Bandar_Balila/081.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 82",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Infitar",
    audio : "Bandar_Balila/082.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 83",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Mutaffin",
    audio : "Bandar_Balila/083.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 84",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Inshiqaq",
    audio : "Bandar_Balila/084.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 85",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Buruj",
    audio : "Bandar_Balila/085.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 86",
    name : "Sheikh Bandar Balila",
    surah : "Surah At-Tariq",
    audio : "Bandar_Balila/086.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 87",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-A'la",
    audio : "Bandar_Balila/087.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 88",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Ghashiyah",
    audio : "Bandar_Balila/088.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 89",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Fajr",
    audio : "Bandar_Balila/089.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 90",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Balad",
    audio : "Bandar_Balila/090.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 91",
    name : "Sheikh Bandar Balila",
    surah : "Surah Ash-Shams",
    audio : "Bandar_Balila/091.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 92",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Lail",
    audio : "Bandar_Balila/092.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 93",
    name : "Sheikh Bandar Balila",
    surah : "Surah Ad-Duha",
    audio : "Bandar_Balila/093.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 94",
    name : "Sheikh Bandar Balila",
    surah : "Surah Ash-Sharh",
    audio : "Bandar_Balila/094.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 95",
    name : "Sheikh Bandar Balila",
    surah : "Surah At-Tin",
    audio : "Bandar_Balila/095.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 96",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-'Alaq",
    audio : "Bandar_Balila/096.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 97",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Qadr",
    audio : "Bandar_Balila/097.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 98",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Bayyinah",
    audio : "Bandar_Balila/098.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 99",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Zilzal",
    audio : "Bandar_Balila/099.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 100",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-'Aadiyat",
    audio : "Bandar_Balila/100.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 101",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Qariah",
    audio : "Bandar_Balila/101.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 102",
    name : "Sheikh Bandar Balila",
    surah : "Surah At-Takathur",
    audio : "Bandar_Balila/102.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 103",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-'Asr",
    audio : "Bandar_Balila/103.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 104",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Humazah",
    audio : "Bandar_Balila/104.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 105",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Fil",
    audio : "Bandar_Balila/105.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 106",
    name : "Sheikh Bandar Balila",
    surah : "Surah Quraish",
    audio : "Bandar_Balila/106.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 107",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Ma'un",
    audio : "Bandar_Balila/107.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 108",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Kauthar",
    audio : "Bandar_Balila/108.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 109",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Kafirun",
    audio : "Bandar_Balila/109.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 110",
    name : "Sheikh Bandar Balila",
    surah : "Surah An-Nasr",
    audio : "Bandar_Balila/110.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 111",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Masad",
    audio : "Bandar_Balila/111.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 112",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Ikhlas",
    audio : "Bandar_Balila/112.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 113",
    name : "Sheikh Bandar Balila",
    surah : "Surah Al-Falaq",
    audio : "Bandar_Balila/113.mp3",
    image : "Bandar_Balila.png"
},
{
    number : "Surah Number 114",
    name : "Sheikh Bandar Balila",
    surah : "Surah An-Nas",
    audio : "Bandar_Balila/114.mp3",
    image : "Bandar_Balila.png"
},
];

let currentQirat = Qirat;
let currentIndex = Number(localStorage.getItem("currentIndex")) || 0;
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function loadQirat(index){
    audioPlayer.src = Qirat[index].audio;

    ftSurah.textContent = Qirat[index].number;
    FtImage.src = Qirat[index].image;
    FtText.textContent = Qirat[index].name;
    Surah.textContent = Qirat[index].surah;

    currentIndex = index;
    if(favorites.includes(index)){
        Heart.src = "White_Heart.png"
    } else {
        Heart.src = "Heart.png";
    }

    localStorage.setItem("currentIndex",index);
}

loadQirat(currentIndex);
updateCount();
showFavorite();

let savedVolume = localStorage.getItem("volume") || 100;
speakrRange.value = savedVolume;
audioPlayer.volume = savedVolume / 100;

// Play Pause ke liye
Play.addEventListener("click", () => {
        if(audioPlayer.paused){
            audioPlayer.play();
            Play.src = "Pause.png";
        } else {
            audioPlayer.pause();
            Play.src = "Play.png";
        }
});

//Next Button ke liye
Next.addEventListener("click",() => {
    currentIndex++;
    Play.src = "Pause.png";

    if(currentIndex >= Qirat.length){
        currentIndex = 0;
    } 

    loadQirat(currentIndex);
    audioPlayer.play();
});

//Previous Button ke liye
Previous.addEventListener("click", () => {
    currentIndex--;
    Play.src = "Pause.png";

    if(currentIndex < 0){
        currentIndex = Qirat.length - 1;
    }

    loadQirat(currentIndex);
    audioPlayer.play();
});

//Range ka code
audioPlayer.addEventListener("loadedmetadata",() => {
    Range_Footer.max = audioPlayer.duration;
});
audioPlayer.addEventListener("timeupdate",()=>{
    Range_Footer.value = audioPlayer.currentTime;
});
Range_Footer.addEventListener("input", () => {
    audioPlayer.currentTime = Range_Footer.value;
});

//Image pe touch karte hi audio chalu ho jave uske liye
QiartImage.forEach((img, index) => {
    img.addEventListener("click", () => {
        currentIndex = index;
        loadQirat(currentIndex);
        audioPlayer.play();
        Play.src = "Pause.png";
    });
});

//time ke liye
function FormatTime(second){
    let hrs = Math.floor(second/3600);
    let mins = Math.floor((second % 3600) / 60);
    let secs = Math.floor(second % 60);

    if(hrs < 10) hrs = "0" + hrs;
    if(mins < 10) mins = "0" + mins;
    if(secs < 10) secs = "0" + secs;

    return hrs + ":" +mins + ":" + secs;
}
audioPlayer.addEventListener("loadedmetadata", () => {
    Range_Footer.max = audioPlayer.duration;
    secondp.textContent = FormatTime(audioPlayer.duration);
});
audioPlayer.addEventListener("timeupdate", () => {
    Range_Footer.value = audioPlayer.currentTime;
    firstP.textContent = FormatTime(audioPlayer.currentTime);
})

//!0 second aage aur 10 second piche ke liye

Back_Ten_Seond.addEventListener("click", () => {
    audioPlayer.currentTime -= 10;
});
Forword_Ten_Second.addEventListener("click", () => {
    audioPlayer.currentTime += 10;
});

//automatic next surah ke liye
audioPlayer.addEventListener("ended", () => {
    currentIndex++;

    if(currentIndex >= Qirat.length){
        currentIndex = 0;
    }

    loadQirat(currentIndex);
    audioPlayer.play();
});

//Searching for left
LeftSearch.addEventListener("input", () => {
    let Value = LeftSearch.value.toLowerCase();
    qaribtn.forEach(qari => {
        if(qari.textContent.toLowerCase().includes(Value)){
            qari.style.display = "flex";
            qari.style.justifyContent = "center";
            qari.style.alignItem = "center";

        } else {
            qari.style.display = "none";
        }
    });
});

//Right side Search ke liye
rightSearch.addEventListener("input", () => {
    let Value = rightSearch.value.toLowerCase().trim();
    cards.forEach(card => {
        let surahName = card.querySelector(".Text-Sudesh").textContent.toLowerCase();
        if (surahName.includes(Value)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});

//Jis Qari ko touch kare uska page open hove
qaribtn.forEach(btn => {
    btn.addEventListener("click", () => {
        let SelectedQari = btn.dataset.qari;
        cards.forEach(card => {
            if(card.dataset.qari === SelectedQari){
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
});

//Volume ke liye
speakrRange.addEventListener("input" , () => {
    audioPlayer.volume = speakrRange.value / 100;
});

//Heart ke liye
Heart.addEventListener("click", () => {
    if(Heart.src.includes("Heart.png")){
        Heart.src = "White_heart.png";
    } else {
        Heart.src = "Heart.png";
    }
});

//Page Swipe karne ke liye

function HideAll(){
    HomePage.style.display = "none";
    FavListPage.style.display = "none";
    AboutUsPage.style.display = "none";
}

HomeBtn.addEventListener("click", () => {
    HideAll();
    HomePage.style.display = "block";
    FooterPage.style.display = "block";
});
AboutUsBtn.addEventListener("click", () => {
    HideAll();
    AboutUsPage.style.display = "block";
    FooterPage.style.display = "none";
});
FavListBtn.addEventListener("click", () => {
    HideAll();
    FavListPage.style.display = "flex";
    FooterPage.style.display = "block";
});

HideAll();
HomePage.style.display = "block";

//ForFavourit List

Heart.addEventListener("click", () => {
    if(favorites.includes(currentIndex)){
        favorites = favorites.filter(
            item => item!== currentIndex
        );
        Heart.src = "Heart.png";
    } else {
        favorites.push(currentIndex);
        Heart.src = "White_Heart.png";
    }

    localStorage.setItem(
        "favorites",JSON.stringify(favorites)
    );

    showFavorite();
    updateCount();
});

function showFavorite(){
    favListPage.innerHTML = "";
    favorites.forEach(index => {
        let fav = Qirat[index];
        let item = document.createElement("div");
        item.classList.add("First"); 
           
        item.innerHTML += `
        <div class="fav-item">
            <img src="${fav.image}" class="QiratImage">
            <h2 class="Text-Sudesh">${fav.name}</h2>
            <p class="SurahJs">${fav.surah}</p>
            <audio class="audioPlayer" src="${fav.audio}"></audio>
        </div>`;

        item.addEventListener("click", () => {
            currentIndex = index;
            loadQirat(currentIndex);
            showFavorite();
            audioPlayer.play();
        });
        favListPage.appendChild(item);
    });
}

//Heart Count karne ke liye

function updateCount(){
    favCount.textContent = favorites.length;
}

//Mode Dark aur Lighr karne ke liye
DarkModeBtn.addEventListener("click",()=>{
    document.body.classList.toggle("dark-mode");
    if(document.body.classList.contains("dark-mode")){
        DarkModeBtn.src = "Light-Mode.png"; 
        localStorage.setItem("theme","dark");
    } else {
        DarkModeBtn.src = "Dark-Mode.png";
        localStorage.setItem("theme","light");
    }
});

if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark-mode");
    if(document.body.classList.contains("dark-mode")){
        DarkModeBtn.src = "Light-Mode.png"; 
        localStorage.setItem("theme","dark");
    } else {
        DarkModeBtn.src = "Dark-Mode.png";
        localStorage.setItem("theme","light");
    }
}

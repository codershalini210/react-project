import Navbar from "./components/Navbar"
import banner from "./assets/banner.jpg"
import "./App.css"
import Propseg from "./components/propseg"
import Infosection from "./components/Infosection"
import Prize from "./components/Prize"
import Cards from "./Cards"
export default function App()
{
  let desart = "Art is a diverse range of human activities and products involving creative or imaginative talent, designed to express technical proficiency, beauty, emotional power, or conceptual ideas. It serves as a form of communication that transcends language, often evoking aesthetic or emotional responses through visual, auditory, or performing"
  let descomp = "Several art competitions and contests are available for artists of all ages, ranging from school students to professionals, with opportunities for online, national, and international participation in 2026. "
  let bannerStyle = {width:"100%",height:"500px"}
  let heading1 = "Every Participant will get"
  let prize1 =  ["✔️ Digital Certificate of Participation",
"✔️ E-Magazine worth Rs.300",
"✔️ Chance to feature in E-magazine",
"✔️ Chance to feature on website"]  
let heading2 = "Every Winner will get"
  let prize2 =  ["✔️ Custom winner trophy with name",
"✔️ Cash prizes worth upto Rs.95000+",
"✔️ Hardcopy of winner certificate",
"✔️ Feature in E-magazine",
"✔️ Feature on website",
"✔️ Spotlight on Instagram & website in front of 78500+ followers"]       // prizes
  return(
    <>
    {/* <Propseg name = "Ron" contact="9843579384"></Propseg>
    <Propseg name="Ranab" contact="389579384"></Propseg> */}
    <Navbar></Navbar>
    {/* <Propseg name = "Devish" contact="sdkhfkjsdhfjk"></Propseg> */}
    <img src={banner} style={bannerStyle}/>
    <Infosection heading="What is Art?" description={desart}></Infosection>
    <div style={{display:"flex"}}>
      
      <Prize prize={prize1} heading={heading1}></Prize>
      <Prize prize={prize2} heading={heading2}></Prize>
    </div>
    <Infosection heading="Competitions" description={descomp}></Infosection>
    <Cards></Cards>
    </>
  )
} 


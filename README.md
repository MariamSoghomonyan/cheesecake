react router dom
inqy componenta bayc functional uni vor linkin sexmum enq activa talis

navlink navigacion linkeri hamar bari hamar verevi(home,about,contact)
sranov anelu depqum refresh chi linum inqy eli a linka bayc react router dimy nenca anum refresh chlini ejy
 <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
        
isk sra depqum refresh linuma 
Link-naxatesvaca eji mejic urish ej gnalu hamar orinak home pageic <Seghmeq aystegh kapi hamar> contact page,sovorakan linkeri hamara

navigate(-1);  -mi qayl heta tanum

vercel-facebackend
jsonplaceholder-pastrasti backend

GET-vercnel
PUT-poxel
POST-avelacnel
DELETE-jnjel 

fetch-tvyalnery backendic qashelu fronti mej dnelu hamar,functiona jsi

fetch("https://jsonplaceholder.typicode.com/comments")
            .then(response => console.log(response));

then asuma spasi minchev bazayic tvyalnery gan araj chi gnum kody kangnuma,henc tvyalnery vercrec het ekav kashxati then functiony,mutqum vercnuma mi hat function,vorn ira mutqum yndunuma ed responsy,patasxany
type-cors-baca karan ogtaorcenq 
json petqa ashxatacnenq vor mer tvyalnery vercnenq

?_limit=3-3 hata berum
ete functiony petqa ashxati 1 angam amenaskzbic senc chenq anum,
  const loadingData = () => {
        fetch("https://jsonplaceholder.typicode.com/comments?_limit=10")
            .then(response => response.json())//tvyalnera talu inch vor dra hamar data->
            .then(data => console.log(data));
    }

    loadingData();
petqa ogtagorcel useEffect,inqy hooka,mutqum yndunuma function u kaxvatsutyunneri zangvac
henc kaxvacutyan popoxakani arzheqnery poxvum en functiony norica ashxatum,etet datark zangvac enq dnum ksahxati 1 angam,erb komponenty knkarvi ekranin,erb vor browsery ejy kkanchi
            .catch(err => console.error(err));
vor erb error lini clienti mot error chlini ayl tpi consoleum

import { useParams } from "react-router-dom"; patasxanatua sra hamar->
http://localhost:3000/single

<Route path="/comments/:name" element={<SingleCommentPage />} /> name-popoxakana inch el grenq ynknelu enq es  ej,inch grenq veragrvelua name-in
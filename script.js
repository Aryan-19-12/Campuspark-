const zones = [
 {name:"Student Zone A",desc:"Main student parking area",capacity:180,available:62,icon:"🅿️"},
 {name:"Girls Hostel Lot",desc:"Hostel-side designated parking",capacity:80,available:18,icon:"🏢"},
 {name:"Academic Block Parking",desc:"Near academic buildings",capacity:100,available:24,icon:"🎓"}
];
const rates={"Two-Wheeler":{Semester:600,Annual:1000},Car:{Semester:1500,Annual:2500}};
let currentPermit=null, photoData="";
const $=id=>document.getElementById(id);
function renderZones(targetId){$(targetId).innerHTML=zones.map(z=>`<div class="zone"><div class="zone-symbol">${z.icon}</div><div class="zone-main"><strong>${z.name}</strong><small>${z.desc}</small><div class="bar"><span style="width:${Math.round((z.capacity-z.available)/z.capacity*100)}%"></span></div><div class="zone-count">${z.capacity-z.available} occupied · ${z.capacity} total spaces</div></div><div class="availability">${z.available} free</div></div>`).join("");}
renderZones("zoneList");renderZones("zoneListFull");
$("totalSpaces").textContent=zones.reduce((a,z)=>a+z.capacity,0);
$("availableSpaces").textContent=zones.reduce((a,z)=>a+z.available,0);
document.querySelectorAll(".tab").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b===btn));document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("active",p.id===btn.dataset.tab));}));
function showTab(name){document.querySelector(`.tab[data-tab="${name}"]`).click();}
function updateFee(){const v=$("calcVehicle").value;const d=document.querySelector(".fee-option.selected").dataset.duration;$("feeAmount").textContent="₹"+rates[v][d].toLocaleString("en-IN");$("feeExplanation").textContent=v+" · "+d;}
$("calcVehicle").addEventListener("change",updateFee);
document.querySelectorAll(".fee-option").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".fee-option").forEach(b=>b.classList.toggle("selected",b===btn));updateFee();}));
$("useFee").addEventListener("click",()=>{$("vehicleType").value=$("calcVehicle").value;$("passType").value=document.querySelector(".fee-option.selected").dataset.duration;showTab("apply");});
$("studentPhoto").addEventListener("change",e=>{const file=e.target.files[0];if(!file){photoData="";return;}if(!file.type.startsWith("image/")){alert("Please select an image file.");e.target.value="";return;}const reader=new FileReader();reader.onload=()=>{photoData=reader.result;};reader.readAsDataURL(file);});
$("applicationForm").addEventListener("submit",e=>{
 e.preventDefault();
 const studentId=$("studentId").value.trim().toUpperCase(), name=$("studentName").value.trim(), reg=$("vehicleReg").value.trim().toUpperCase(), vehicle=$("vehicleType").value, zone=$("parkingZone").value, duration=$("passType").value;
 if(!studentId||!name||!reg){return;}
 const random=String(Math.floor(100000+Math.random()*900000));
 currentPermit={studentId,name,reg,vehicle,zone,duration,number:"CP-2026-"+random,fee:rates[vehicle][duration],photo:photoData};
 $("permitDetails").innerHTML=`<div><strong>Student:</strong> ${escapeHtml(name)}</div><div><strong>Student ID:</strong> ${escapeHtml(studentId)}</div><div><strong>Vehicle:</strong> ${escapeHtml(reg)}</div><div><strong>Type:</strong> ${escapeHtml(vehicle)}</div><div><strong>Zone:</strong> ${escapeHtml(zone)}</div><div><strong>Pass:</strong> ${escapeHtml(duration)} · ₹${rates[vehicle][duration].toLocaleString("en-IN")}</div>`;
 $("permitNumber").textContent=currentPermit.number;
 $("permitPhoto").innerHTML=photoData?`<img alt="Student photo" src="${photoData}">`:"STUDENT<br>PHOTO";
 $("permitEmpty").style.display="none";$("permitCard").style.display="block";$("printPermit").style.display="block";
 $("permitStatus").textContent="Generated";$("permitStatus").style.fontSize="19px";$("permitStatusSub").textContent="Demo permit created";
 $("applyNotice").textContent="Permit generated successfully. Open the Digital permit tab to view it, or verify its number."; $("applyNotice").classList.add("show");
 showTab("permit");
});
function escapeHtml(value){return value.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
$("printPermit").addEventListener("click",()=>window.print());
$("verifyForm").addEventListener("submit",e=>{e.preventDefault();const input=$("verifyNumber").value.trim().toUpperCase(),result=$("verifyResult");result.className="verify-result show";if(currentPermit&&input===currentPermit.number.toUpperCase()){result.classList.add("ok");result.innerHTML=`<strong>✓ Demo permit found</strong><br>Student: ${escapeHtml(currentPermit.name)}<br>Vehicle: ${escapeHtml(currentPermit.reg)}<br>Zone: ${escapeHtml(currentPermit.zone)}<br>Pass: ${escapeHtml(currentPermit.duration)}<br>Status: Demo active`;}else{result.classList.add("bad");result.innerHTML="<strong>Permit not found</strong><br>Check the number or generate a permit in this browser first.";}});
$("resetBtn").addEventListener("click",()=>{if(!confirm("Reset the form and clear the current demo permit?"))return;currentPermit=null;photoData="";$("applicationForm").reset();$("studentPhoto").value="";$("permitEmpty").style.display="block";$("permitCard").style.display="none";$("printPermit").style.display="none";$("permitStatus").textContent="Not issued";$("permitStatus").style.fontSize="25px";$("permitStatusSub").textContent="Complete the application";$("applyNotice").classList.remove("show");$("verifyForm").reset();$("verifyResult").className="verify-result";showTab("apply");});
updateFee();
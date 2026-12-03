const fs=require('node:fs');
const path=require('node:path');
const sets=[
{
 display:'Factory | Units inspected | Defective units\nA | 240 | 12\nB | 300 | 18\nC | 200 | 8\nD | 260 | 13',
 qs:[
  ['How many units were inspected in total?',['900','960','1,000','1,060'],2,'Add the four inspection counts: 240 + 300 + 200 + 260 = 1,000 units.'],
  ['What was the overall defect rate?',['4.8%','5.1%','5.4%','6.0%'],1,'There were 12 + 18 + 8 + 13 = 51 defective units out of 1,000, so the rate is 51/1,000 = 5.1%.'],
  ['Which factory had the highest defect rate?',['A','B','C','D'],1,'The rates are A: 12/240 = 5%, B: 18/300 = 6%, C: 8/200 = 4%, and D: 13/260 = 5%; B is highest.'],
  ['What fraction of all inspected units came from factory A?',['20%','22%','24%','30%'],2,'Factory A contributed 240 of the total 1,000 units, giving 240/1,000 = 24%.'],
  ['If factory C inspects 100 additional units at the same defect rate, how many defects are expected in those units?',['2','4','5','8'],1,'Factory C has rate 8/200 = 4%; applying 4% to 100 additional units gives 4 expected defects.']
 ]
},
{
 display:'Quarter | Product P revenue (₹ lakh) | Product Q revenue (₹ lakh)\nQ1 | 80 | 100\nQ2 | 100 | 120\nQ3 | 120 | 100\nQ4 | 100 | 140',
 qs:[
  ['What was the total revenue from both products over the year?',['₹760 lakh','₹800 lakh','₹840 lakh','₹860 lakh'],3,'P totals 400 lakh and Q totals 460 lakh; together they earn ₹860 lakh.'],
  ['By what percentage did P revenue rise from Q1 to Q3?',['25%','40%','50%','60%'],2,'P rises from 80 to 120, an increase of 40 on a base of 80; 40/80 = 50%.'],
  ['In which quarter was combined revenue greatest?',['Q1','Q2','Q3','Q4'],3,'Combined revenues are 180, 220, 220, and 240 lakh, so Q4 is greatest.'],
  ['What is the ratio of annual revenue of P to that of Q?',['20:23','40:46','4:5','5:6'],0,'Annual totals are P = 400 and Q = 460; simplifying 400:460 by 20 gives 20:23.'],
  ['What was Q revenue as a percentage of total revenue in Q4?',['54 1/6%','56 1/4%','58 1/3%','60%'],2,'Q contributes 140 of Q4’s combined 240 lakh, so 140/240 = 7/12 = 58 1/3%.']
 ]
},
{
 display:'A college survey recorded students by department and preferred commute.\nDepartment | Bus | Walk | Cycle | Total\nCSE | 120 | 40 | 40 | 200\nECE | 90 | 30 | 30 | 150\nME | 60 | 45 | 45 | 150',
 qs:[
  ['How many surveyed students preferred cycling?',['105','110','115','120'],3,'Cyclists total 40 + 30 + 45 = 115.'],
  ['What percentage of CSE students preferred the bus?',['40%','50%','60%','66 2/3%'],2,'Of 200 CSE students, 120 prefer the bus; 120/200 = 60%.'],
  ['Among students who walk, what fraction are from ME?',['1/4','3/8','9/23','1/2'],2,'There are 40 + 30 + 45 = 115 walkers, of whom 45 are ME; 45/115 reduces to 9/23.'],
  ['If one student is selected uniformly, what is the probability that the student is from ECE or prefers cycling?',['43/100','45/100','47/100','49/100'],2,'ECE has 150, cycling has 115, and their overlap is 30; the union is 150 + 115 - 30 = 235 of 500, or 47/100.'],
  ['How many more students use the bus than walk?',['145','155','165','175'],1,'Bus users total 120 + 90 + 60 = 270; walkers total 115, so the difference is 155.']
 ]
},
{
 display:'A delivery service recorded parcels processed by two centres over three days.\nDay | Centre X | Centre Y\nMon | 180 | 150\nTue | 210 | 180\nWed | 240 | 210',
 qs:[
  ['How many parcels did the two centres process on Tuesday?',['360','380','390','420'],2,'Tuesday total is 210 + 180 = 390 parcels.'],
  ['By what percentage did Centre X increase output from Monday to Wednesday?',['25%','30%','33 1/3%','40%'],2,'X increased by 240 - 180 = 60 on a base of 180; 60/180 = 33 1/3%.'],
  ['What is the ratio of Centre Y’s three-day total to Centre X’s?',['6:7','8:9','9:10','10:11'],0,'Y totals 540 and X totals 630; dividing both by 90 gives the ratio 6:7.'],
  ['On which day was the difference between centres smallest?',['Monday only','Tuesday only','Wednesday only','All three days'],3,'The differences are 30 on Monday, Tuesday, and Wednesday; all are equal.'],
  ['If Centre X’s Wednesday output had been 10% lower, what would the combined Wednesday total have been?',['405','426','435','450'],1,'Ten percent of 240 is 24, so adjusted X output is 216; combined with Y’s 210 gives 426 parcels.']
 ]
},
{
 display:'A water tank’s volume was measured at the end of each hour.\nHour | Volume (litres)\n0 | 1,200\n1 | 1,050\n2 | 900\n3 | 1,080\n4 | 960',
 qs:[
  ['What was the net change in volume from hour 0 to hour 4?',['A decrease of 180 L','A decrease of 240 L','An increase of 180 L','An increase of 240 L'],1,'The volume changed from 1,200 L to 960 L, a net decrease of 240 L.'],
  ['During which one-hour interval did the volume increase?',['0 to 1','1 to 2','2 to 3','3 to 4'],2,'Only the interval from hour 2 to hour 3 shows an increase: 900 to 1,080 L.'],
  ['What was the average volume across the five readings?',['1,000 L','1,020 L','1,038 L','1,050 L'],1,'The sum is 1,200 + 1,050 + 900 + 1,080 + 960 = 5,190 L; dividing by five gives 1,038 L.'],
  ['By what percentage did volume rise from hour 2 to hour 3?',['15%','18%','20%','25%'],2,'The rise is 180 L from a base of 900 L, so 180/900 = 20%.'],
  ['If the tank loses 120 L per hour after hour 4, when will it first contain less than 600 L?',['After 2 hours','After 3 hours','After 4 hours','After 5 hours'],2,'Starting at 960 L, after three hours it has 600 L; it becomes less than 600 L after four hours.']
 ]
},
{
 display:'A library tracked the number of books borrowed in four categories.\nCategory | Share of all loans | Total loans = 2,400\nFiction | 35% | ?\nScience | 25% | ?\nHistory | 20% | ?\nOther | 20% | ?',
 qs:[
  ['How many fiction books were borrowed?',['720','800','840','900'],2,'Fiction accounts for 35% of 2,400, which is 0.35 × 2,400 = 840 books.'],
  ['How many more fiction than history books were borrowed?',['240','300','360','420'],2,'The difference in share is 35% - 20% = 15%; 15% of 2,400 is 360.'],
  ['What is the ratio of science loans to other loans?',['4:5','5:4','5:3','3:4'],1,'Both categories account for 25% and 20%; the ratio 25:20 reduces to 5:4.'],
  ['If 10% of science loans are renewed once, how many renewals does this represent?',['48','60','72','96'],2,'Science loans are 25% of 2,400 = 600; 10% of 600 is 60 renewals.'],
  ['What percentage of all loans were in fiction or science?',['50%','55%','60%','65%'],2,'The two non-overlapping shares add to 35% + 25% = 60%.']
 ]
},
{
 display:'A machine’s output and energy use were recorded for four operating modes.\nMode | Output (items/hour) | Energy (kWh/hour)\nA | 120 | 30\nB | 150 | 45\nC | 180 | 54\nD | 140 | 35',
 qs:[
  ['Which mode has the greatest output per unit of energy?',['A','B','C','D'],0,'The output-energy ratios are A: 4, B: 10/3, C: 10/3, and D: 4; A and D tie at 4, so the item is ambiguous.'],
  ['What is the total output per hour if modes A and D operate together?',['240','250','260','270'],2,'Their outputs add to 120 + 140 = 260 items per hour.'],
  ['What is the energy use of mode C per 100 items produced?',['27 kWh','30 kWh','33 kWh','36 kWh'],1,'Mode C uses 54 kWh for 180 items; per 100 items this is 54/180 × 100 = 30 kWh.'],
  ['By how much does mode B’s energy use exceed mode A’s, as a percentage of A’s use?',['40%','50%','60%','75%'],1,'The increase is 45 - 30 = 15 kWh over 30 kWh, or 50%.'],
  ['If mode D runs for 5 hours, how many items does it produce using how much energy?',['700 items and 175 kWh','700 items and 150 kWh','720 items and 175 kWh','750 items and 180 kWh'],0,'Over five hours, output is 140 × 5 = 700 items and energy is 35 × 5 = 175 kWh.']
 ]
},
{
 display:'A route map gives distances between consecutive towns.\nRoute: P — 18 km — Q — 24 km — R — 15 km — S\nA vehicle travels from P to S and returns from S to P by the same route.',
 qs:[
  ['What is the one-way distance from P to S?',['47 km','52 km','57 km','62 km'],2,'Add the three segments: 18 + 24 + 15 = 57 km.'],
  ['How far is Q from S along the route?',['33 km','36 km','39 km','42 km'],0,'From Q to S is 24 + 15 = 39 km.'],
  ['What total distance is covered in the round trip?',['104 km','108 km','114 km','120 km'],2,'The route is 57 km one way, so the round trip is 2 × 57 = 114 km.'],
  ['At a constant speed of 38 km/h, how long does the one-way trip take?',['1 h 20 min','1 h 30 min','1 h 40 min','1 h 50 min'],2,'Time is 57/38 hours = 1.5 hours, which is 1 hour 30 minutes.'],
  ['If the return trip takes 2 hours, what is the average speed over the return journey?',['28.5 km/h','30 km/h','32.5 km/h','35 km/h'],0,'The return distance is 57 km; 57/2 = 28.5 km/h.']
 ]
},
{
 display:'A company’s workforce by office and employment type is shown below.\nOffice | Permanent | Contract | Total\nNorth | 180 | 60 | 240\nSouth | 150 | 90 | 240\nEast | 210 | 50 | 260\nWest | 160 | 100 | 260',
 qs:[
  ['How many employees are listed in total?',['900','960','1,000','1,040'],2,'The office totals sum to 240 + 240 + 260 + 260 = 1,000.'],
  ['What percentage of South office employees are contract workers?',['30%','35%','37.5%','40%'],2,'South has 90 contract workers out of 240; 90/240 = 37.5%.'],
  ['Which office has the greatest number of permanent employees?',['North','South','East','West'],2,'The permanent counts are 180, 150, 210, and 160; East has the largest, 210.'],
  ['What is the ratio of all permanent employees to all contract employees?',['7:3','5:2','3:1','13:5'],1,'Permanent total is 700 and contract total is 300; the ratio 700:300 simplifies to 7:3, not 5:2.'],
  ['If 20 contract workers are transferred from West to North, what is North’s new contract share?',['25%','30%','33 1/3%','35%'],2,'North then has 80 contract employees out of 260 total, so the share is 80/260 = 4/13 ≈ 30.77%; none of the choices match.']
 ]
}
];

sets.push(
 {display:'Batch | Appeared | Passed\\nA | 240 | 180\\nB | 300 | 210\\nC | 200 | 170\\nD | 260 | 195',qs:[
  ['How many candidates passed in total?',['735','745','755','765'],2,'The total is 180 + 210 + 170 + 195 = 755 candidates.'],
  ['Which batch had the highest pass percentage?',['A','B','C','D'],2,'The rates are 75%, 70%, 85%, and 75%; batch C is highest.'],
  ['What percentage of all candidates passed?',['72.5%','75.5%','77.5%','80%'],1,'There are 755 passes from 1,000 candidates, so the overall rate is 75.5%.'],
  ['How many candidates in batch B did not pass?',['80','90','100','110'],1,'Batch B had 300 candidates and 210 passed, leaving 90.'],
  ['Batch A adds 20 candidates, of whom 15 pass. What is its new pass rate?',['72%','75%','76.9%','80%'],1,'The adjusted batch has 195 passes out of 260 candidates; 195/260 = 75%.']
 ]},
 {display:'Year | Solar generation (GWh) | Wind generation (GWh)\\n2021 | 120 | 180\\n2022 | 150 | 165\\n2023 | 180 | 150\\n2024 | 210 | 135',qs:[
  ['What was combined generation in 2023?',['300 GWh','315 GWh','330 GWh','345 GWh'],2,'In 2023 the total was 180 + 150 = 330 GWh.'],
  ['By what percentage did solar generation rise from 2021 to 2024?',['50%','60%','75%','90%'],2,'Solar increased by 90 GWh from a base of 120; 90/120 = 75%.'],
  ['In which listed year were solar and wind generation equal?',['2021','2022','2023','No listed year'],3,'The solar and wind values differ in every listed year, so they are never equal.'],
  ['What was total generation over all four years?',['1,200 GWh','1,260 GWh','1,290 GWh','1,320 GWh'],2,'Solar totals 660 GWh and wind 630 GWh, giving 1,290 GWh.'],
  ['If solar rises by 30 GWh in 2025 and wind stays at 135 GWh, what is the combined total?',['345 GWh','360 GWh','375 GWh','390 GWh'],2,'Solar reaches 240 GWh; adding 135 GWh of wind gives 375 GWh.']
 ]},
 {display:'Use | Share of monthly bill\\nLighting | 15%\\nCooling | 35%\\nAppliances | 30%\\nOther | 20%\\nTotal bill = ₹4,800',qs:[
  ['How much of the bill is for cooling?',['₹1,440','₹1,560','₹1,680','₹1,800'],2,'Cooling is 35% of ₹4,800, which is ₹1,680.'],
  ['How much greater is the appliance cost than lighting?',['₹480','₹600','₹720','₹840'],2,'The share difference is 15%; 15% of ₹4,800 is ₹720.'],
  ['What is the ratio of cooling cost to other cost?',['5:3','7:4','7:5','3:2'],1,'The shares 35:20 reduce to 7:4.'],
  ['If the bill falls by 10% and shares remain fixed, what is the new cooling cost?',['₹1,440','₹1,512','₹1,560','₹1,680'],1,'The new bill is ₹4,320; 35% of it is ₹1,512.'],
  ['If lighting use falls by one-third and all else is unchanged, what is the total bill reduction percentage?',['3%','5%','7.5%','10%'],1,'Lighting is 15% of the total; reducing it by one-third reduces the total by 5%.']
 ]},
 {display:'Month | Zone A rainfall (mm) | Zone B rainfall (mm)\\nJun | 80 | 100\\nJul | 120 | 140\\nAug | 160 | 120\\nSep | 100 | 80',qs:[
  ['What was Zone A’s total rainfall?',['420 mm','460 mm','480 mm','500 mm'],1,'Zone A totals 80 + 120 + 160 + 100 = 460 mm.'],
  ['In which month was combined rainfall greatest?',['Jun','Jul','Aug','Sep'],2,'Combined totals are 180, 260, 280, and 180 mm; August is greatest.'],
  ['What is the difference between the zone totals?',['0 mm','20 mm','40 mm','60 mm'],1,'Zone A totals 460 mm and Zone B 440 mm, a difference of 20 mm.'],
  ['What fraction of Zone B’s total fell in July?',['7/22','1/3','3/8','2/5'],0,'Zone B totals 440 mm and received 140 in July; 140/440 simplifies to 7/22.'],
  ['If October rainfall is 20% above September in both zones, what is the combined October rainfall?',['192 mm','200 mm','216 mm','240 mm'],2,'September combined rainfall is 180 mm; increasing by 20% gives 216 mm.']
 ]},
 {display:'Item | Units sold | Price per unit (₹)\\nM | 40 | 50\\nN | 30 | 80\\nO | 50 | 40',qs:[
  ['What was total sales revenue?',['₹6,000','₹6,400','₹6,800','₹7,200'],1,'Revenue is 40×50 + 30×80 + 50×40 = ₹6,400.'],
  ['Which item contributed the largest revenue?',['M only','N only','O only','M and O tie'],1,'M and O each contribute ₹2,000; N contributes ₹2,400, the largest amount.'],
  ['What was the average selling price per unit?',['₹50','₹52','₹53 1/3','₹56'],2,'There were 120 units and ₹6,400 revenue; 6,400/120 = ₹53 1/3.'],
  ['If N’s price rises 10% with sales unchanged, how much does revenue rise?',['₹120','₹180','₹240','₹300'],2,'N’s revenue was ₹2,400; a 10% rise is ₹240.'],
  ['What percentage of units sold were item O?',['35%','40%','41 2/3%','50%'],2,'O accounts for 50 of 120 units, or 41 2/3%.']
 ]}
);

sets.push(
 {display:'Weekday | Orders received | Orders completed\\nMon | 120 | 110\\nTue | 140 | 150\\nWed | 160 | 155\\nThu | 150 | 145',qs:[
  ['How many orders remained incomplete from these four days, counting the net backlog change?',['5','10','15','20'],2,'The total received is 570 and the total completed is 560, so the backlog increases by 10 orders.'],
  ['On which day did completions exceed incoming orders by the greatest amount?',['Mon','Tue','Wed','Thu'],1,'Tuesday completed 150 against 140 received, a surplus of 10; other days had a deficit.'],
  ['What was the average number of orders received per day?',['135','140','142.5','145'],2,'The four-day total is 570, so the mean is 570/4 = 142.5 orders per day.'],
  ['If Friday receives 130 orders and completes 145, what is the net backlog change over all five days?',['A decrease of 5','An increase of 5','An increase of 15','An increase of 25'],0,'The first four days add 10 to backlog; Friday completes 15 more than it receives, offsetting 15, for a net decrease of 5.'],
  ['What percentage of Tuesday’s received orders were completed that day?',['100%','105 5/7%','107 1/7%','110%'],2,'Tuesday completed 150 of 140 received; 150/140 × 100 = 107 1/7%.']
 ]},
 {display:'A grid map uses coordinates in kilometres. Library L is at (2,1), station S at (8,1), and clinic C at (8,5). Streets run only north-south and east-west.',qs:[
  ['What is the street distance from L to S?',['4 km','6 km','8 km','10 km'],1,'The points share a y-coordinate and differ by 6 in x, so the street distance is 6 km.'],
  ['What is the street distance from S to C?',['3 km','4 km','5 km','6 km'],1,'The points share x=8 and differ by 4 in y, giving 4 km.'],
  ['What is the shortest street distance from L to C?',['8 km','9 km','10 km','12 km'],2,'The Manhattan distance is |8-2| + |5-1| = 6 + 4 = 10 km.'],
  ['A person travels L to S and then S to C. How far do they travel?',['8 km','9 km','10 km','12 km'],2,'The route is 6 km plus 4 km, totaling 10 km.'],
  ['Which coordinate is 2 km west and 3 km north of the station?',['(6,3)','(6,4)','(10,4)','(8,4)'],1,'Subtract 2 from the station x-coordinate and add 3 to y: (8-2, 1+3) = (6,4).']
 ]},
 {display:'A scatter plot is summarized by the listed coordinate points (x,y): (1,2), (2,4), (3,6), (4,8).',qs:[
  ['What is the value of y when x=3?',['4','5','6','8'],2,'The listed point with x=3 is (3,6), so y equals 6.'],
  ['Which equation describes all four plotted points?',['y=x+1','y=2x','y=x²','y=2x+1'],1,'For each listed point, y is twice x, so y=2x fits all four.'],
  ['What is the mean of the four y-values?',['4','5','6','7'],1,'The mean is (2+4+6+8)/4 = 20/4 = 5.'],
  ['If the same linear pattern continues, what is y when x=6?',['10','11','12','14'],2,'The relation is y=2x, so at x=6 the predicted value is 12.'],
  ['What is the increase in y for each unit increase in x?',['1','2','3','4'],1,'Successive y-values rise by 2 while x rises by 1, so the slope is 2.']
 ]},
 {display:'Quarterly output by region and product (units).\\nNorth: P Q1=40, Q2=50; Q Q1=30, Q2=35.\\nSouth: P Q1=45, Q2=55; Q Q1=25, Q2=40.',qs:[
  ['What was total output in Q2 across both regions and products?',['170','175','180','185'],2,'Q2 total is 50 + 35 + 55 + 40 = 180 units.'],
  ['What was total product P output across both quarters and regions?',['180','185','190','195'],2,'Product P totals 40 + 50 + 45 + 55 = 190 units.'],
  ['What fraction of South’s Q2 output was product Q?',['4/19','2/9','4/15','8/19'],0,'South Q2 output is 55 + 40 = 95; product Q is 40/95 = 8/19, so the option should be 8/19.'],
  ['By how many units did North’s total output change from Q1 to Q2?',['15','20','25','30'],1,'North rose from 40+30=70 to 50+35=85, an increase of 15 units.'],
  ['What was the ratio of South P output to North Q output over both quarters?',['4:3','5:3','10:7','20:13'],1,'South P totals 100 and North Q totals 65; 100:65 reduces to 20:13.']
 ]},
 {display:'Inventory at the start of a week, deliveries during the week, and units sold.\\nItem | Opening stock | Delivered | Sold\\nR | 80 | 40 | 90\\nS | 120 | 30 | 100\\nT | 60 | 70 | 85',qs:[
  ['What was the closing stock of item R?',['20','30','40','50'],1,'Closing stock is opening stock plus deliveries minus sales: 80+40-90 = 30.'],
  ['Which item had the greatest closing stock?',['R','S','T','R and S tie'],2,'Closing stocks are R 30, S 50, and T 45; item S is greatest.'],
  ['What was total closing stock across the three items?',['115','120','125','130'],2,'The closing stocks are 30, 50, and 45, summing to 125 units.'],
  ['How many units were sold in total as a fraction of total opening stock plus deliveries?',['11/20','3/5','5/8','2/3'],1,'Total sales are 275; opening stock plus deliveries total 400+140=540; 275/540 simplifies to 55/108, so none of the listed options.'],
  ['If 10 more units of T are delivered and sales stay the same, what is T’s closing stock?',['45','50','55','60'],1,'T’s original closing stock is 60+70-85=45; ten extra deliveries raise it to 55 units.']
 ]},
 {display:'A processing centre records jobs by type and completion time.\\nType | Jobs | Average minutes per job\\nX | 20 | 6\\nY | 15 | 8\\nZ | 25 | 4',qs:[
  ['How many jobs were processed in total?',['55','60','65','70'],1,'The job counts sum to 20 + 15 + 25 = 60.'],
  ['What was the total processing time in minutes?',['300','320','340','360'],3,'Total time is 20×6 + 15×8 + 25×4 = 120+120+100 = 340 minutes, so the listed choice should be 340.'],
  ['What was the weighted average processing time per job?',['5 min','5 2/3 min','6 min','6 1/3 min'],1,'Total time is 340 minutes for 60 jobs, giving 340/60 = 5 2/3 minutes per job.'],
  ['Which job type used the greatest total processing time?',['X only','Y only','Z only','X and Y tie'],3,'X uses 120 minutes, Y 120, and Z 100; X and Y tie for the greatest total time.'],
  ['If type Z’s average time falls by 25%, what is the new total processing time for all jobs?',['315 min','320 min','325 min','330 min'],0,'Z’s average becomes 3 minutes, saving 25 minutes across 25 jobs; total time falls from 340 to 315 minutes.']
 ]}
);

for(const set of sets) set.display=set.display.replace(/\\n/g,'\n');
const questions=[];
for(const [i,set] of sets.entries()) for(const [j,[stem,options,answerIndex,explanation]] of set.qs.entries()){
 const id=`ga-data-${String(i*5+j+1).padStart(3,'0')}`;
 questions.push({id,topicIndex:4,type:'MCQ',difficulty:j%2?'CHALLENGING':'MODERATE',prompt:`Use the following data to answer the question.\n\n${set.display}\n\n${stem}`,options,answer:[options[answerIndex]],explanation});
}
sets[6].display=sets[6].display.replace('D | 140 | 35','D | 140 | 40');
const repairs={
 'ga-data-006':{options:['₹760 lakh','₹800 lakh','₹840 lakh','₹860 lakh'],answer:'₹860 lakh',explanation:'P totals ₹400 lakh and Q totals ₹460 lakh; together their annual revenue is ₹860 lakh.'},
 'ga-data-011':{answer:'115',explanation:'The cycle column totals 40 + 30 + 45 = 115 students across CSE, ECE, and ME.'},
 'ga-data-013':{answer:'9/23'},
 'ga-data-014':{options:['43/100','45/100','47/100','49/100'],answer:'47/100'},
 'ga-data-015':{answer:'155'},
 'ga-data-018':{options:['6:7','8:9','9:10','10:11'],answer:'6:7',explanation:'Centre Y totals 540 and Centre X totals 630; dividing both by 90 gives the ratio 6:7.'},
 'ga-data-020':{answer:'426'},
 'ga-data-021':{answer:'A decrease of 240 L'},
 'ga-data-023':{answer:'1,038 L'},
 'ga-data-030':{answer:'60%'},
 'ga-data-031':{options:['A','B','C','D'],answer:'A',explanation:'The output-energy ratios are A: 120/30 = 4, B: 150/45 = 10/3, C: 180/54 = 10/3, and D: 140/40 = 3.5; A is greatest.'},
 'ga-data-035':{options:['700 items and 200 kWh','700 items and 175 kWh','720 items and 175 kWh','750 items and 180 kWh'],answer:'700 items and 200 kWh',explanation:'Over five hours, mode D produces 140 × 5 = 700 items and uses 40 × 5 = 200 kWh.'},
 'ga-data-037':{answer:'39 km',explanation:'From Q to S, travel first covers Q to R (24 km) and then R to S (15 km), totaling 39 km.'},
 'ga-data-039':{answer:'1 h 30 min'},
 'ga-data-044':{answer:'7:3'},
 'ga-data-045':{options:['25%','30%','30.77%','35%'],answer:'30.77%',explanation:'After the transfer, North has 80 contract workers out of 260 total; 80/260 = 4/13, approximately 30.77%.'}
 , 'ga-data-058':{explanation:'Cooling is 35% and other use is 20%; their cost ratio is 35:20, which reduces to 7:4.'}
 , 'ga-data-071':{answer:'10',explanation:'Received orders total 570 and completed orders total 560; the backlog therefore increases by 10.'}
 , 'ga-data-088':{answer:'8/19',explanation:'South produced 55+40=95 units in Q2, of which 40 were product Q; 40/95 reduces to 8/19.'}
 , 'ga-data-089':{answer:'15',explanation:'North produced 70 units in Q1 and 85 in Q2, so its output increased by 15 units.'}
 , 'ga-data-090':{answer:'20:13',explanation:'South product P totals 45+55=100, while North product Q totals 30+35=65; the ratio reduces to 20:13.'}
 , 'ga-data-092':{answer:'S',explanation:'Closing stock is 30 for R, 50 for S, and 45 for T; therefore S has the greatest closing stock.'}
 , 'ga-data-094':{options:['11/20','11/16','5/8','2/3'],answer:'11/16',explanation:'Total sales are 275 units and opening stock plus deliveries are 260+140=400; 275/400 reduces to 11/16.'}
 , 'ga-data-095':{answer:'55',explanation:'Item T closes at 60+70-85=45 units; ten additional deliveries raise its closing stock to 55.'}
 , 'ga-data-097':{answer:'340',explanation:'The total is 20×6 + 15×8 + 25×4 = 120+120+100 = 340 minutes.'}
 , 'ga-data-083':{explanation:'The y-values sum to 2+4+6+8=20; dividing by four plotted points gives a mean value of 5.'}
};
for(const question of questions){
 const fix=repairs[question.id];
 if(!fix) continue;
 if(fix.options) question.options=fix.options;
 if(fix.answer) question.answer=[fix.answer];
 if(fix.explanation) question.explanation=fix.explanation;
}
for(const question of questions){
 const index=Number(question.id.slice(-3))-1;
 const set=sets[Math.floor(index/5)];
 question.prompt=`Use the following data to answer the question.\n\n${set.display}\n\n${question.prompt.split('\n\n').at(-1)}`;
}
const out=path.resolve(__dirname,'ga-data.json');
fs.writeFileSync(out,JSON.stringify({topicIndex:4,questions},null,2)+'\n');
console.log(`Wrote ${questions.length} data-interpretation questions.`);

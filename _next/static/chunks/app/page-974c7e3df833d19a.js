const projectCurrentConstructionStages={"29cd54fb-eaeb-4cf2-9320-2e685395e313":{"label":"Каркас и мезонин","detail":"По графе «Статус»: перекрытие подвала в зоне A; несущий каркас и мезонинная плита в зонах B и C. Последняя запись: 03.03 — мезонинная плита 45%. Это последняя запись источника, а не оценка готовности на сегодня.","rows":[4]},"5fec5f9b-f483-4e82-8c2b-4c01cdd45a3d":{"label":"Фундамент · земляные работы","detail":"По графе «Статус»: блок A — заливка фундамента; блок C и группа E/D/Smartvillas — земляные работы. Для блока B и новых вилл фактический этап не заполнен. Этапы разных блоков не объединяются в общую степень готовности.","rows":[9,10,11,12,13]},"18b942aa-cf04-4355-9e75-be1a2f9bb36b":{"label":"Стены · бассейны · подготовка","detail":"По графе «Статус»: виллы — строительство перегородок и бассейнов (последняя запись 03.03: 75% и 85% соответственно); апартаменты — расчистка территории и подготовка котлована (запись 07.08). Краткое резюме разных частей проекта, не общая готовность. Графа «Статус» имеет приоритет по решению Екатерины 22.10.2026.","rows":[1,2]},"8cd96b10-a3e8-4318-814b-29faddbfe896":{"label":"Кладка стен","detail":"По графе «Статус», последняя запись 03.03: стены апартаментов — 75%, стены вилл — 70%; подготовительные работы общих зон. Это последние записанные сведения, не новая оценка готовности. Графа «Статус» имеет приоритет по решению Екатерины 22.10.2026.","rows":[7,8]}};
function russianCount(value,one,few,many){const count=Number(value),n=Math.abs(count)%100,last=n%10;return String(value)+" "+(n>=11&&n<=14?many:last===1?one:last>=2&&last<=4?few:many)}
function unitHasGreenVillageTransfer(rows,unit){let deals=new Set(rows.filter(r=>r.kind==="deal"&&r.data.unit===unit.id&&r.data.status!=="Отменена").map(r=>r.id));let payments=new Set(rows.filter(r=>r.kind==="payment"&&deals.has(r.data.deal)).map(r=>r.id));return rows.some(r=>r.kind==="receipt"&&payments.has(r.data.payment)&&r.data.status==="Подтверждено"&&r.data.method==="Зачёт"&&Number(r.data.amount)>0&&/(?:перевложени[ея]|перенос)[\s\S]{0,100}Green\s*Village/i.test(String(r.data.notes||"")))||rows.some(r=>r.kind==="deal"&&deals.has(r.id)&&/(?:^|\n)Подтверждённое перевложение из Green Village · /u.test(String(r.data.sourceReferences||"")))}
(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[974],{907:()=>{},1977:(e,a,t)=>{"use strict";t.d(a,{default:()=>aB});var n=t(3365);function s(e,a){let t=e.find(e=>"agency"===e.kind&&e.id===a)?.data.name;return/^(direct\s*client|прямой\s+клиент)(?:$|\s*[/·(—–-])/i.test(String(t??"").trim())}var i=t(7283);let l=i.Yj().trim().max(24e3).default(""),r=i.Yj().trim().max(1500),d=i.Yj().trim().min(1,"Заполните название").max(150),c=i.Yj().uuid(),o=i.au.number().finite().min(0).max(1e10).refine(e=>.001>Math.abs(100*e-Math.round(100*e)),"Не более двух знаков после запятой"),u=i.Yj().regex(/^(20[2-9]\d|21\d\d)-(0[1-9]|1[0-2])$/,"Укажите месяц начиная с 2024 года").refine(e=>e>="2024-01"),m=i.Yj().regex(/^(20[0-9]\d|21\d\d)-(0[1-9]|1[0-2])$/,"Укажите корректный месяц"),h=i.KC([m,i.eu("")]),p={historicalUnit:i.Ik({cpsDetails:l,name:d,project:c,client:i.KC([c,i.eu("")]).default(""),clientNames:l,sourceKey:r.default(""),status:i.k5(["Ожидает переноса","Перенесён","Частичный перенос","Закрыт возвратом","Требует сверки"]),destinationUnit:i.KC([c,i.eu("")]).default(""),destinationText:l,sourceReferences:l,notes:l}),discrepancy:i.Ik({name:d,entityKind:i.k5(["project","block","unit","client","agency","agent","deal","stage","payment","receipt","transfer"]),entityId:c,field:d,sourceA:d,valueA:r.min(1,"Укажите значение первого источника"),sourceB:d,valueB:r.min(1,"Укажите значение второго источника"),status:i.k5(["Требует проверки","На проверке","Отложено","Решено"]),resolution:r,notes:r}),project:i.Ik({plannedVillaCount:i.au.number().int().min(0).optional(),catalogExcluded:i.k5(["","Да"]).default(""),catalogSummary:r.default(""),sourceProjectName:r.default(""),manualReviewStatus:i.k5(["","Проверено"]).default(""),manualReviewedAt:i.Yj().max(80).default(""),manualReviewedBy:i.Yj().max(300).default(""),manualReviewFingerprint:i.Yj().max(80).default(""),locationMapUrl:i.KC([i.eu(""),i.Yj().trim().max(1500).url().refine(e=>/^https?:\/\//i.test(e),"Укажите ссылку http:// или https://")]).default(""),constructionCompletionText:i.Yj().trim().max(600).default(""),legalEntity:l,companyRegistration:l,companyDocuments:l,landOwner:l,landLeaseDocument:l,projectLeaseholdYears:l,leaseholdExtensionTerms:l,clientContractSignatory:l,signatoryAuthority:l,clientContractTemplate:l,commonClientTerms:l,projectPermits:l,legalNotes:l,projectTenureType:i.k5(["","Лизхолд","Фрихолд"]).default(""),leaseholdStartDate:i.KC([i.Yj().date(),i.eu("")]).default(""),leaseholdEndDate:i.KC([i.Yj().date(),i.eu("")]).default(""),projectMasterPlan:i.Yj().trim().max(24e3).default(""),cpsDetails:l,recordType:i.k5(["Активный","Исторический"]).default("Активный"),name:d,constructionStatus:i.k5(["Не указан","Строится","Достроено"]).default("Не указан"),location:r,notes:r,structure:i.k5(["Блоки","Виллы без блоков"]).default("Блоки")}),block:i.Ik({catalogExcluded:i.k5(["","Да"]).default(""),constructionCompletionText:i.Yj().trim().max(600).default(""),cpsDetails:l,name:d,constructionStatus:i.k5(["Не указан","Строится","Достроено"]).default("Не указан"),project:c,layout:i.k5(["Сетка","Коридор (7 колонок)"]).default("Сетка"),type:i.k5(["Апартаменты","Виллы","Смешанный"]),notes:r}),unit:i.Ik({catalogExcluded:i.k5(["","Да"]).default(""),landArea:i.KC([i.eu(""),i.au.number().finite().min(0).max(1e5)]).default(""),buildingArea:i.KC([i.eu(""),i.au.number().finite().min(0).max(1e5)]).default(""),livingArea:i.KC([i.eu(""),i.au.number().finite().min(0).max(1e5)]).default(""),deliveryDetails:r.default(""),tenureType:i.k5(["","Лизхолд","Фрихолд"]).default(""),masterPlanUrl:i.KC([i.eu(""),i.Yj().trim().max(1500).url("Укажите корректную ссылку").refine(e=>/^https?:\/\//i.test(e),"Ссылка должна начинаться с http:// или https://")]).default(""),leaseholdYears:i.KC([i.Yj().trim().max(100),i.ai().finite().positive()]).default(""),cpsDetails:l,reconciliationDetails:l,databaseDetails:l,inventoryStatus:i.k5(["В учёте","Не существует"]).default("В учёте"),sourceKey:r.default(""),name:d,clientNameSource:r.default(""),clientSourceText:r.default(""),sourceClientStatus:r.default(""),sourceClientId:r.default(""),project:i.KC([c,i.eu("")]).default(""),block:i.KC([c,i.eu("")]),bedrooms:i.au.number().int().min(0).max(30).default(0),type:i.k5(["Апартаменты","Вилла","Пентхаус","Smart villa","Коммерческое помещение"]),floor:r,area:i.KC([i.eu(""),i.au.number().min(0).max(1e5)]),price:i.KC([i.eu(""),o]),status:i.k5(["Не определён","Свободен","Бронь","Продан","Перепродажа","Резерв","Резерв под перевложение","Резерв владельцев"]),positionX:i.au.number().int().min(1).max(50),positionY:i.au.number().int().min(1).max(100),notes:r}),agency:i.Ik({name:d,phone:r,email:i.KC([i.Yj().email("Проверьте email"),i.eu("")]),notes:r}),agent:i.Ik({name:d,agency:c,phone:r,email:i.KC([i.Yj().email("Проверьте email"),i.eu("")]),notes:r}),client:i.Ik({citizenship:r.default(""),communicationLanguage:i.k5(["Не указан","Русскоязычный","Англоязычный","Украинский","Польский","Польский / Английский","Украинский / русский"]).default("Не указан"),cpsDetails:l,firstName:r.default(""),lastName:r.default(""),address:r.default(""),passportNumber:r.default(""),birthDetails:r.default(""),birthDate:r.default(""),sourceReferences:l,sourceKey:r.default(""),name:d,type:i.k5(["Физическое лицо","Компания"]),phone:r,email:i.KC([i.Yj().email("Проверьте email"),i.eu("")]),manager:r,notes:r}),deal:i.Ik({penalty30Days:i.KC([i.au.number().int().min(1).max(3650),i.eu("")]).default(""),penalty30Boundary:i.k5(["","Свыше","От"]).default(""),penalty60Days:i.KC([i.au.number().int().min(1).max(3650),i.eu("")]).default(""),penalty60Boundary:i.k5(["","Свыше","От"]).default(""),penalty100Days:i.KC([i.au.number().int().min(1).max(3650),i.eu("")]).default(""),penalty100Boundary:i.k5(["","Свыше","От"]).default(""),penaltyAccrualPeriod:i.k5(["","Разово","В день","В месяц"]).default(""),penaltyThresholdVerified:i.k5(["","Да"]).default(""),saleType:i.k5(["Продажа компании","Перепродажа инвестора"]).default("Продажа компании"),sellerClient:i.KC([c,i.eu("")]).default(""),individualTerms:l,pbgRefundStatus:i.k5(["Не указано","Предусмотрен","Не предусмотрен"]).default("Не указано"),pbgRefundTrigger:l,pbgRefundTerms:l,paymentScheduleMode:i.k5(["Не указан","По датам","По этапам строительства"]).default("Не указан"),guaranteedIncomeStatus:i.k5(["Не указано","Есть","Нет"]).default("Не указано"),guaranteedIncomeRate:l,guaranteedIncomeDuration:l,contractLeaseholdEnd:i.KC([i.Yj().date(),i.eu("")]).default(""),contractLeaseholdYears:l,contractExtensionTerms:l,penalty30Percent:i.KC([i.eu(""),i.au.number().finite().min(0).max(100)]).default(""),penalty30Base:i.k5(["Не указана","Стоимость объекта","Просроченная сумма"]).default("Не указана"),penalty60Percent:i.KC([i.eu(""),i.au.number().finite().min(0).max(100)]).default(""),penalty60Base:i.k5(["Не указана","Стоимость объекта","Просроченная сумма"]).default("Не указана"),penalty100Percent:i.KC([i.eu(""),i.au.number().finite().min(0).max(100)]).default(""),penaltyTierMode:i.k5(["Не указан","Заменяет","Суммируется"]).default("Не указан"),bookingAmount:i.KC([i.eu(""),o]).default(""),bookingRefundability:i.k5(["Не указана","Возвратная","Невозвратная","По условиям договора"]).default("Не указана"),bookingDocument:l,bookingTerms:l,gracePeriod:l,coBuyerNames:l,cpsDetails:l,signatureDate:r.default(""),sourceClientStatus:r.default(""),agencySource:r.default(""),constructionTerms:l,constructionAddendum:l,penaltyTerms:l,guaranteedIncomeTerms:l,contractDocument:l,documentFolder:l,constructionDeadline:r.default(""),sourceUnitType:l,sourceReferences:l,sourceKey:r.default(""),name:d,client:c,unit:c,agency:i.KC([c,i.eu("")]).default(""),agent:i.KC([c,i.eu("")]).default(""),price:o,status:i.k5(["Черновик","Действует","Завершена","Расторгнута"]),notes:r}),stage:i.Ik({plannedPeriodText:i.Yj().trim().max(100).default(""),status:i.k5(["Не указан","Не начат","В работе","Завершён"]).default("Не начат"),completedDate:i.KC([i.Yj().date(),i.eu("")]).default(""),plannedDate:i.KC([i.Yj().date(),i.eu("")]).default(""),project:i.KC([c,i.eu("")]).default(""),name:d,block:i.KC([c,i.eu("")]),number:i.au.number().int().min(0).max(999),month:u,notes:r}),payment:i.Ik({penaltyFor:i.KC([c,i.eu("")]).default(""),penaltyBasis:l,noticePeriodDays:i.eu(30).optional(),noticeReceivedDate:i.KC([i.Yj().date(),i.eu("")]).optional(),noticeReceiptReference:i.Yj().trim().max(1500).optional(),dueDate:i.KC([i.Yj().date(),i.eu("")]).default(""),rescheduledDate:i.KC([i.Yj().date(),i.eu("")]).default(""),rescheduleReason:l,purpose:i.k5(["Не указан","Бронь","Первый взнос","Рассрочка","Штраф","Прочее"]).default("Не указан"),sourceKey:r.default(""),name:d,deal:c,amount:o.refine(e=>e>0,"Сумма должна быть больше нуля"),rule:i.k5(["Дата","Этап"]),month:h,stage:i.KC([c,i.eu("")]),offset:i.au.number().int().min(0).max(120),status:i.k5(["Ожидаем","Задержка платежа","Привязан к этапу","Перевложены в новый Green Village","Нездоровая дебиторка","К перевложению"]),notes:r}),receipt:i.Ik({resaleDeal:i.KC([c,i.eu("")]).default(""),method:i.k5(["Деньги","Зачёт","Прощение долга"]).default("Деньги"),sourceKey:r.default(""),name:d,payment:c,amount:o.refine(e=>e>0),date:i.Yj().regex(/^\d{4}-\d{2}-\d{2}$/),status:i.k5(["На проверке","Подтверждено","Отменено"]),notes:r}),transfer:i.Ik({name:d,from:c,to:c,amount:o,notes:r,status:i.eu("Черновик")})},x={agreement:"Общий договор апарт-отеля",sourceOverdue:"Просрочка по источнику",sourceSummary:"Финансовая сводка источника",historicalUnit:"Исторический юнит",project:"Проект",block:"Блок / объект",unit:"Юнит",client:"Клиент",agency:"Агентство",agent:"Агент",deal:"Сделка",stage:"Этап",payment:"Плановый платёж",receipt:"Поступление",transfer:"Перевложение",discrepancy:"Расхождение"},j=["Нездоровая дебиторка","К перевложению"],g=e=>new Intl.NumberFormat("ru-RU",{maximumFractionDigits:2}).format(e);const portfolioSnapshotIndexes=new WeakMap;function portfolioSnapshotIndex(rows){let index=portfolioSnapshotIndexes.get(rows);if(index)return index;index={byId:new Map,byKind:new Map,cash:new Map,credit:new Map};for(const row of rows){if(!index.byId.has(row.id))index.byId.set(row.id,row);if(row.data.catalogExcluded!=="Да"&&(row.kind!=="unit"||row.data.inventoryStatus!=="Не существует")){let group=index.byKind.get(row.kind);if(!group)index.byKind.set(row.kind,group=[]);group.push(row)}if(row.kind!=="receipt"||row.data.status!=="Подтверждено")continue;const method=row.data.method,target=!method||method==="Деньги"?index.cash:["Зачёт","Прощение долга"].includes(String(method))?index.credit:null;if(target)target.set(row.data.payment,(target.get(row.data.payment)??0)+Math.round(100*budgetAmount(row)))}portfolioSnapshotIndexes.set(rows,index);return index}function b(e,a){return(portfolioSnapshotIndex(e).cash.get(a)??0)/100}function f(e,a){return(portfolioSnapshotIndex(e).credit.get(a)??0)/100}function y(e,a){return Math.max(0,Math.round(100*budgetAmount(a))-Math.round((b(e,a.id)+f(e,a.id))*100))/100}function paymentDisplayStatus(rows,payment){if(isSupersededPayment(payment))return "Заменён";let amount=budgetAmount(payment),remaining=y(rows,payment);if(amount>0&&remaining===0)return "Погашено";const agreement=handoverPaymentArrangement(rows,payment);if(agreement)return handoverAgreementLabel(agreement);return payment.data.status==="Погашено"?"Ожидаем":payment.data.status||"Ожидаем"}
function stageSaveData(data){return data.plannedDate?{...data,month:data.plannedDate.slice(0,7)}:data}
function recordUnit(rows,record){if(!record)return null;let deal=record.kind==="deal"?record:record.kind==="payment"?rows.find(r=>r.kind==="deal"&&r.id===record.data.deal):record.kind==="receipt"?rows.find(r=>r.kind==="deal"&&r.id===rows.find(p=>p.kind==="payment"&&p.id===record.data.payment)?.data.deal):record.kind==="client"?rows.find(r=>r.kind==="deal"&&r.data.client===record.id):null;return rows.find(r=>r.kind==="unit"&&r.id===deal?.data.unit)||null}
function k(e,a,t){return a.data.block?a.data.block===t.data.block:!!a.data.project&&a.data.project===(t.data.project||e.find(e=>e.id===t.data.block)?.data.project)}function noticePaymentDue(data){
 const date=String(data.noticeReceivedDate||'');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!String(data.noticeReceiptReference||'').trim())return '';
 const received=new Date(date+'T00:00:00Z');
 if(!Number.isFinite(received.getTime())||received.toISOString().slice(0,10)!==date)return '';
 received.setUTCDate(received.getUTCDate()+30);
 return String(data.rescheduledDate||received.toISOString().slice(0,10));
}
function v(e,a){if(handoverPaymentArrangement(e,a))return"";if(a.data.noticePeriodDays===30)return noticePaymentDue(a.data);if("Этап"!==a.data.rule)return String(a.data.rescheduledDate||a.data.dueDate||"");let t=e.find(e=>e.id===a.data.stage&&"stage"===e.kind);if(t?.data.status!=="Завершён"||!t.data.completedDate)return"";let[n,s,i]=String(t.data.completedDate).split("-").map(Number),l=new Date(Date.UTC(n,s-1+Number(a.data.offset||0),1)),r=new Date(Date.UTC(l.getUTCFullYear(),l.getUTCMonth()+1,0)).getUTCDate();l.setUTCDate(Math.min(i,r));let d=l.toISOString().slice(0,10);return String(a.data.rescheduledDate||d)}function N(e,a){if(handoverPaymentArrangement(e,a))return"";return"Этап"===a.data.rule?v(e,a).slice(0,7):String(a.data.rescheduledDate||a.data.dueDate||a.data.month||"").slice(0,7)}function w(e){return e?new Date(e+"-01T12:00:00").toLocaleDateString("ru-RU",{month:"long",year:"numeric"}).replace(" г.",""):"Срок не определён"}function S(e){return e?.data.purpose&&"Не указан"!==e.data.purpose?String(e.data.purpose):/депозит от клиента|бронировани|бронь/i.test(String(e?.data.name||""))?"Бронь":"Не указан"}var C=t(1521),D=t(646),A=t(9225),U=t(1364),z=t(8662),T=t(5490);function $(...e){return(0,T.QP)((0,z.$)(e))}var _=t(6168),M=t(193);let L=(0,_.F)("inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",{variants:{variant:{default:"bg-primary text-primary-foreground hover:bg-primary/90",destructive:"bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40",outline:"border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/80",ghost:"hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",link:"text-primary underline-offset-4 hover:underline"},size:{default:"h-9 px-4 py-2 has-[>svg]:px-3",xs:"h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",sm:"h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5",lg:"h-10 rounded-md px-6 has-[>svg]:px-4",icon:"size-9","icon-xs":"size-6 rounded-md [&_svg:not([class*='size-'])]:size-3","icon-sm":"size-8","icon-lg":"size-10"}},defaultVariants:{variant:"default",size:"default"}});function F({className:e,variant:a="default",size:t="default",asChild:s=!1,...i}){let l=s?M.bL:"button";return(0,n.jsx)(l,{"data-slot":"button","data-variant":a,"data-size":t,className:$(L({variant:a,size:t,className:e})),...i})}function P({...e}){return(0,n.jsx)(U.bL,{"data-slot":"dialog",...e})}function R({...e}){return(0,n.jsx)(U.ZL,{"data-slot":"dialog-portal",...e})}function E({className:e,...a}){return(0,n.jsx)(U.hJ,{"data-slot":"dialog-overlay",className:$("fixed inset-0 z-50 bg-black/50 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0",e),...a})}function K({className:e,children:a,showCloseButton:t=!0,...s}){return(0,n.jsxs)(R,{"data-slot":"dialog-portal",children:[(0,n.jsx)(E,{}),(0,n.jsxs)(U.UC,{"data-slot":"dialog-content",className:$("fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border bg-background p-6 shadow-lg duration-200 outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 sm:max-w-lg",e),...s,children:[a,t&&(0,n.jsxs)(U.bm,{"data-slot":"dialog-close",className:"absolute top-4 right-4 rounded-xs opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",children:[(0,n.jsx)(A.A,{}),(0,n.jsx)("span",{className:"sr-only",children:"Close"})]})]})]})}function I({className:e,...a}){return(0,n.jsx)("div",{"data-slot":"dialog-header",className:$("flex flex-col gap-2 text-center sm:text-left",e),...a})}function Y({className:e,...a}){return(0,n.jsx)(U.hE,{"data-slot":"dialog-title",className:$("text-lg leading-none font-semibold",e),...a})}function B({className:e,...a}){return(0,n.jsx)(U.VY,{"data-slot":"dialog-description",className:$("text-sm text-muted-foreground",e),...a})}function q({className:e,type:a,...t}){return(0,n.jsx)("input",{type:a,"data-slot":"input",className:$("h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/30","focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50","aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",e),...t})}function O({className:e,...a}){return(0,n.jsx)("textarea",{"data-slot":"textarea",className:$("flex field-sizing-content min-h-16 w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:ring-destructive/40",e),...a})}function J(e){let a=[];for(let t of e.matchAll(/\b(?:https?:\/\/|www\.)[^\s<>"']+/gi)){let e=t[0].replace(/[.,;:!?]+$/,"");for(;e.endsWith(")")&&(e.match(/\)/g)||[]).length>(e.match(/\(/g)||[]).length;)e=e.slice(0,-1);let n=/^www\./i.test(e)?`https://${e}`:e;try{let e=new URL(n);if(!["http:","https:"].includes(e.protocol)||!e.hostname)continue}catch{continue}a.push({start:t.index,end:t.index+e.length,label:e,href:n})}return a}function contractDisplayText(value){return String(value??"").replace(/(^|\n)\s*Договор\s*:\s*ссылка\s*\/\s*название\s*:\s*/gi,"$1")}function V({value:e}){let a=contractDisplayText(e),t=0,s=J(a).map(e=>{let s=a.slice(t,e.start);return t=e.end,(0,n.jsxs)(C.Fragment,{children:[s,(0,n.jsx)("a",{className:"record-link",style:{overflowWrap:"anywhere"},href:e.href,target:"_blank",rel:"noopener noreferrer",children:e.label})]},e.start)});return(0,n.jsxs)(n.Fragment,{children:[s,a.slice(t)]})}function X({value:e}){let a=J(String(e??""));return a.length?(0,n.jsx)("span",{style:{display:"flex",gap:12,flexWrap:"wrap",marginTop:8},children:a.map((e,t)=>(0,n.jsxs)("a",{className:"record-link",href:e.href,target:"_blank",rel:"noopener noreferrer",title:e.label,children:["Открыть",a.length>1?` ссылку ${t+1}`:""," ↗"]},e.start))}):null}let Z=[{title:"Компания и документы",fields:[{key:"legalEntity",label:"Название юридического лица"},{key:"companyRegistration",label:"Регистрационные данные компании",type:"textarea"},{key:"companyDocuments",label:"Документы компании — названия и ссылки",type:"textarea"}]},{title:"Земля и права",fields:[{key:"landOwner",label:"Владелец земли"},{key:"landLeaseDocument",label:"Договор аренды земли — реквизиты и ссылка",type:"textarea"},{key:"projectTenureType",label:"Тип владения",options:["","Лизхолд","Фрихолд"]},{key:"projectLeaseholdYears",label:"Лизхолд, лет (например, 25 + 25)"},{key:"leaseholdStartDate",label:"Дата начала лизхолда",type:"date"},{key:"leaseholdEndDate",label:"Дата окончания основного срока",type:"date"},{key:"leaseholdExtensionTerms",label:"Продление и условия окончания лизхолда",type:"textarea"}]},{title:"Общие условия для клиентов",fields:[{key:"clientContractSignatory",label:"Подписант договоров — имя и должность"},{key:"signatoryAuthority",label:"Основание полномочий — документ и ссылка",type:"textarea"},{key:"clientContractTemplate",label:"Типовой договор клиента — ссылка",type:"textarea"},{key:"commonClientTerms",label:"Общие условия договоров",type:"textarea"}]},{title:"Планы и дополнительные документы",fields:[{key:"projectMasterPlan",label:"Мастер-планы проекта — ссылки (каждая с новой строки)",type:"textarea"},{key:"projectPermits",label:"Разрешения и документы на строительство — ссылки",type:"textarea"},{key:"legalNotes",label:"Юридические примечания",type:"textarea"}]}];var H=t(5059);function W({project:e,onClose:a,onSaved:t}){let[s,i]=(0,C.useState)(!1),[l,r]=(0,C.useState)({...e.data}),[d,c]=(0,C.useState)(!1),[o,u]=(0,C.useState)(""),[m,h]=(0,C.useState)(""),x=s&&JSON.stringify(l)!==JSON.stringify(e.data);async function j(a){a.preventDefault(),c(!0),u("");try{let a=p.project.parse(l),n=await (0,H.St)("/api/workspace",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({kind:"project",id:e.id,version:e.version,data:a})}),s=await n.json();if(!n.ok)throw Error(s.error||"Не удалось сохранить");let d=await t();if(!d)throw Error("Сохранено, но не удалось обновить данные. Откройте проект повторно.");r({...d.find(a=>a.id===e.id).data}),i(!1),h("Сохранено")}catch(e){u(e instanceof Error?e.message:"Ошибка сохранения")}finally{c(!1)}}return(0,n.jsx)(P,{open:!0,onOpenChange:e=>{!e&&!d&&(!x||window.confirm("Закрыть без сохранения изменений?"))&&a()},children:(0,n.jsxs)(K,{className:"project-info-dialog",children:[(0,n.jsxs)(I,{children:[(0,n.jsxs)(Y,{children:[e.data.name," \xb7 О проекте и документы"]}),(0,n.jsx)(B,{children:"Юридическая информация и общие условия проекта. Индивидуальные условия сохраняются в сделках."})]}),(0,n.jsxs)("form",{onSubmit:j,children:[(0,n.jsxs)("div",{className:"project-info-actions",children:[!s&&(0,n.jsxs)(F,{type:"button",variant:"outline",onClick:()=>{r({...e.data}),i(!0),h("")},children:[(0,n.jsx)(D.A,{size:16}),"Редактировать"]}),m&&(0,n.jsx)("span",{role:"status",children:m})]}),Z.map(a=>(0,n.jsxs)("section",{className:"project-info-section",children:[(0,n.jsx)("h3",{children:a.title}),(0,n.jsx)("div",{className:"project-info-grid",children:a.fields.map(a=>{let t=s?l[a.key]:e.data[a.key];return s?(0,n.jsxs)("label",{className:"textarea"===a.type?"wide":"",children:[(0,n.jsx)("span",{children:a.label}),a.options?(0,n.jsx)("select",{"aria-label":a.label,value:String(t||""),onChange:e=>r({...l,[a.key]:e.target.value}),children:a.options.map(e=>(0,n.jsx)("option",{value:e,children:e||"Не указан"},e))}):"textarea"===a.type?(0,n.jsx)(O,{value:t||"",onChange:e=>r({...l,[a.key]:e.target.value})}):(0,n.jsx)(q,{type:a.type||"text",value:t||"",onChange:e=>r({...l,[a.key]:e.target.value})}),(0,n.jsx)(X,{value:t})]},a.key):(0,n.jsxs)("div",{className:"textarea"===a.type?"wide":"",children:[(0,n.jsx)("span",{className:"project-info-label",children:a.label}),(0,n.jsx)("div",{className:"project-info-value",children:t?(0,n.jsx)(V,{value:t}):(0,n.jsx)("span",{className:"project-info-empty",children:"Не заполнено"})})]},a.key)})})]},a.title)),o&&(0,n.jsx)("p",{role:"alert",className:"form-error",children:o}),s&&(0,n.jsxs)("div",{className:"project-info-footer",children:[(0,n.jsx)(F,{type:"button",variant:"outline",disabled:d,onClick:()=>{(!x||window.confirm("Отменить изменения?"))&&(i(!1),u(""))},children:"Отмена"}),(0,n.jsx)(F,{disabled:d,children:d?"Сохраняем…":"Сохранить"})]})]})]})})}t(9385);var G=t(524),Q=t(8448),ee=t(4165),ea=t(9559),et=t(6274),en=t(9411),es=t(1699),ei=t(1059),el=t(4139),er=t(6832),ed=t(6187),ec=t(2294),eo=t(7615),eu=t(2705),em=t(1214),eh=t(6633),ep=t(5938),ex=t(8009),ej=t(2911),eg=t(6821),eb=t(9925),ef=t(4829),ey=t(1049);function ek({...e}){return(0,n.jsx)(U.bL,{"data-slot":"sheet",...e})}function ev({...e}){return(0,n.jsx)(U.ZL,{"data-slot":"sheet-portal",...e})}function eN({className:e,...a}){return(0,n.jsx)(U.hJ,{"data-slot":"sheet-overlay",className:$("fixed inset-0 z-50 bg-black/50 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0",e),...a})}function ew({className:e,children:a,side:t="right",showCloseButton:s=!0,...i}){return(0,n.jsxs)(ev,{children:[(0,n.jsx)(eN,{}),(0,n.jsxs)(U.UC,{"data-slot":"sheet-content",className:$("fixed z-50 flex flex-col gap-4 bg-background shadow-lg transition ease-in-out data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:animate-in data-[state=open]:duration-500","right"===t&&"inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm","left"===t&&"inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm","top"===t&&"inset-x-0 top-0 h-auto border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top","bottom"===t&&"inset-x-0 bottom-0 h-auto border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",e),...i,children:[a,s&&(0,n.jsxs)(U.bm,{className:"absolute top-4 right-4 rounded-xs opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none data-[state=open]:bg-secondary",children:[(0,n.jsx)(A.A,{className:"size-4"}),(0,n.jsx)("span",{className:"sr-only",children:"Close"})]})]})]})}function eS({className:e,...a}){return(0,n.jsx)("div",{"data-slot":"sheet-header",className:$("flex flex-col gap-1.5 p-4",e),...a})}function eC({className:e,...a}){return(0,n.jsx)(U.hE,{"data-slot":"sheet-title",className:$("font-semibold text-foreground",e),...a})}function eD({className:e,...a}){return(0,n.jsx)(U.VY,{"data-slot":"sheet-description",className:$("text-sm text-muted-foreground",e),...a})}var eA=t(5420);function eU({delayDuration:e=0,...a}){return(0,n.jsx)(eA.Kq,{"data-slot":"tooltip-provider",delayDuration:e,...a})}function ez({...e}){return(0,n.jsx)(eA.bL,{"data-slot":"tooltip",...e})}function eT({...e}){return(0,n.jsx)(eA.l9,{"data-slot":"tooltip-trigger",...e})}function e$({className:e,sideOffset:a=0,children:t,...s}){return(0,n.jsx)(eA.ZL,{children:(0,n.jsxs)(eA.UC,{"data-slot":"tooltip-content",sideOffset:a,className:$("z-50 w-fit origin-(--radix-tooltip-content-transform-origin) animate-in rounded-md bg-foreground px-3 py-1.5 text-xs text-balance text-background fade-in-0 zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",e),...s,children:[t,(0,n.jsx)(eA.i3,{className:"z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px] bg-foreground fill-foreground"})]})})}let e_=C.createContext(null);function eM(){let e=C.useContext(e_);if(!e)throw Error("useSidebar must be used within a SidebarProvider.");return e}function eL({defaultOpen:e=!0,open:a,onOpenChange:t,className:s,style:i,children:l,...r}){let d=function(){let[e,a]=C.useState(void 0);return C.useEffect(()=>{let e=window.matchMedia("(max-width: 767px)"),t=()=>{a(window.innerWidth<768)};return e.addEventListener("change",t),a(window.innerWidth<768),()=>e.removeEventListener("change",t)},[]),!!e}(),[c,o]=C.useState(!1),[u,m]=C.useState(e),h=a??u,p=C.useCallback(e=>{let a="function"==typeof e?e(h):e;t?t(a):m(a),document.cookie=`sidebar_state=${a}; path=/; max-age=604800`},[t,h]),x=C.useCallback(()=>d?o(e=>!e):p(e=>!e),[d,p,o]);C.useEffect(()=>{let e=e=>{"b"===e.key&&(e.metaKey||e.ctrlKey)&&(e.preventDefault(),x())};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[x]);let j=h?"expanded":"collapsed",g=C.useMemo(()=>({state:j,open:h,setOpen:p,isMobile:d,openMobile:c,setOpenMobile:o,toggleSidebar:x}),[j,h,p,d,c,o,x]);return(0,n.jsx)(e_.Provider,{value:g,children:(0,n.jsx)(eU,{delayDuration:0,children:(0,n.jsx)("div",{"data-slot":"sidebar-wrapper",style:{"--sidebar-width":"16rem","--sidebar-width-icon":"3rem",...i},className:$("group/sidebar-wrapper flex min-h-svh w-full has-data-[variant=inset]:bg-sidebar",s),...r,children:l})})})}function eF({side:e="left",variant:a="sidebar",collapsible:t="offcanvas",className:s,children:i,...l}){let{isMobile:r,state:d,openMobile:c,setOpenMobile:o}=eM();return"none"===t?(0,n.jsx)("div",{"data-slot":"sidebar",className:$("flex h-full w-(--sidebar-width) flex-col bg-sidebar text-sidebar-foreground",s),...l,children:i}):r?(0,n.jsx)(ek,{open:c,onOpenChange:o,...l,children:(0,n.jsxs)(ew,{"data-sidebar":"sidebar","data-slot":"sidebar","data-mobile":"true",className:"w-(--sidebar-width) bg-sidebar p-0 text-sidebar-foreground [&>button]:hidden",style:{"--sidebar-width":"18rem"},side:e,children:[(0,n.jsxs)(eS,{className:"sr-only",children:[(0,n.jsx)(eC,{children:"Sidebar"}),(0,n.jsx)(eD,{children:"Displays the mobile sidebar."})]}),(0,n.jsx)("div",{className:"flex h-full w-full flex-col",children:i})]})}):(0,n.jsxs)("div",{className:"group peer hidden text-sidebar-foreground md:block","data-state":d,"data-collapsible":"collapsed"===d?t:"","data-variant":a,"data-side":e,"data-slot":"sidebar",children:[(0,n.jsx)("div",{"data-slot":"sidebar-gap",className:$("relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear","group-data-[collapsible=offcanvas]:w-0","group-data-[side=right]:rotate-180","floating"===a||"inset"===a?"group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]":"group-data-[collapsible=icon]:w-(--sidebar-width-icon)")}),(0,n.jsx)("div",{"data-slot":"sidebar-container",className:$("fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear md:flex","left"===e?"left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]":"right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]","floating"===a||"inset"===a?"p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]":"group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l",s),...l,children:(0,n.jsx)("div",{"data-sidebar":"sidebar","data-slot":"sidebar-inner",className:"flex h-full w-full flex-col bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:border-sidebar-border group-data-[variant=floating]:shadow-sm",children:i})})]})}function eP({className:e,onClick:a,...t}){let{toggleSidebar:s}=eM();return(0,n.jsxs)(F,{"data-sidebar":"trigger","data-slot":"sidebar-trigger",variant:"ghost",size:"icon",className:$("size-7",e),onClick:e=>{a?.(e),s()},...t,children:[(0,n.jsx)(ey.A,{}),(0,n.jsx)("span",{className:"sr-only",children:"Toggle Sidebar"})]})}function eR({className:e,...a}){return(0,n.jsx)("main",{"data-slot":"sidebar-inset",className:$("relative flex w-full flex-1 flex-col bg-background","md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2",e),...a})}function eE({className:e,...a}){return(0,n.jsx)("div",{"data-slot":"sidebar-header","data-sidebar":"header",className:$("flex flex-col gap-2 p-2",e),...a})}function eK({className:e,...a}){return(0,n.jsx)("div",{"data-slot":"sidebar-footer","data-sidebar":"footer",className:$("flex flex-col gap-2 p-2",e),...a})}function eI({className:e,...a}){return(0,n.jsx)("div",{"data-slot":"sidebar-content","data-sidebar":"content",className:$("flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden",e),...a})}function eY({className:e,...a}){return(0,n.jsx)("ul",{"data-slot":"sidebar-menu","data-sidebar":"menu",className:$("flex w-full min-w-0 flex-col gap-1",e),...a})}function eB({className:e,...a}){return(0,n.jsx)("li",{"data-slot":"sidebar-menu-item","data-sidebar":"menu-item",className:$("group/menu-item relative",e),...a})}let eq=(0,_.F)("peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm ring-sidebar-ring outline-hidden transition-[width,height,padding] group-has-data-[sidebar=menu-action]/menu-item:pr-8 group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",{variants:{variant:{default:"hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",outline:"bg-background shadow-[0_0_0_1px_var(--sidebar-border)] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_var(--sidebar-accent)]"},size:{default:"h-8 text-sm",sm:"h-7 text-xs",lg:"h-12 text-sm group-data-[collapsible=icon]:p-0!"}},defaultVariants:{variant:"default",size:"default"}});function eO({asChild:e=!1,isActive:a=!1,variant:t="default",size:s="default",tooltip:i,className:l,...r}){let d=e?M.bL:"button",{isMobile:c,state:o}=eM(),u=(0,n.jsx)(d,{"data-slot":"sidebar-menu-button","data-sidebar":"menu-button","data-size":s,"data-active":a,className:$(eq({variant:t,size:s}),l),...r});return i?("string"==typeof i&&(i={children:i}),(0,n.jsxs)(ez,{children:[(0,n.jsx)(eT,{asChild:!0,children:u}),(0,n.jsx)(e$,{side:"right",align:"center",hidden:"collapsed"!==o||c,...i})]})):u}var eJ=t(9255),eV=t(8380),eX=t(489);function eZ({...e}){return(0,n.jsx)(eX.bL,{"data-slot":"select",...e})}function eH({...e}){return(0,n.jsx)(eX.WT,{"data-slot":"select-value",...e})}function eW({className:e,size:a="default",children:t,...s}){return(0,n.jsxs)(eX.l9,{"data-slot":"select-trigger","data-size":a,className:$("flex w-fit items-center justify-between gap-2 rounded-md border border-input bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[placeholder]:text-muted-foreground data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",e),...s,children:[t,(0,n.jsx)(eX.In,{asChild:!0,children:(0,n.jsx)(eJ.A,{className:"size-4 opacity-50"})})]})}function eG({className:e,children:a,position:t="item-aligned",align:s="center",...i}){return(0,n.jsx)(eX.ZL,{children:(0,n.jsxs)(eX.UC,{"data-slot":"select-content",className:$("relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border bg-popover text-popover-foreground shadow-md data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95","popper"===t&&"data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",e),position:t,align:s,...i,children:[(0,n.jsx)(e0,{}),(0,n.jsx)(eX.LM,{className:$("p-1","popper"===t&&"h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)] scroll-my-1"),children:a}),(0,n.jsx)(e1,{})]})})}function eQ({className:e,children:a,...t}){return(0,n.jsxs)(eX.q7,{"data-slot":"select-item",className:$("relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",e),...t,children:[(0,n.jsx)("span",{"data-slot":"select-item-indicator",className:"absolute right-2 flex size-3.5 items-center justify-center",children:(0,n.jsx)(eX.VF,{children:(0,n.jsx)(eg.A,{className:"size-4"})})}),(0,n.jsx)(eX.p4,{children:a})]})}function e0({className:e,...a}){return(0,n.jsx)(eX.PP,{"data-slot":"select-scroll-up-button",className:$("flex cursor-default items-center justify-center py-1",e),...a,children:(0,n.jsx)(eV.A,{className:"size-4"})})}function e1({className:e,...a}){return(0,n.jsx)(eX.wn,{"data-slot":"select-scroll-down-button",className:$("flex cursor-default items-center justify-center py-1",e),...a,children:(0,n.jsx)(eJ.A,{className:"size-4"})})}function e2({className:e,...a}){return(0,n.jsx)("div",{"data-slot":"table-container",className:"relative w-full overflow-x-auto",children:(0,n.jsx)("table",{"data-slot":"table",className:$("w-full caption-bottom text-sm",e),...a})})}function e5({className:e,...a}){return(0,n.jsx)("thead",{"data-slot":"table-header",className:$("[&_tr]:border-b",e),...a})}function e3({className:e,...a}){return(0,n.jsx)("tbody",{"data-slot":"table-body",className:$("[&_tr:last-child]:border-0",e),...a})}function e4({className:e,...a}){return(0,n.jsx)("tr",{"data-slot":"table-row",className:$("border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted",e),...a})}function e6({className:e,...a}){return(0,n.jsx)("th",{"data-slot":"table-head",className:$("h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",e),...a})}function e9({className:e,...a}){return(0,n.jsx)("td",{"data-slot":"table-cell",className:$("p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",e),...a})}function e7({className:e,...a}){return(0,n.jsx)("div",{"data-slot":"empty",className:$("flex min-w-0 flex-1 flex-col items-center justify-center gap-6 rounded-lg border-dashed p-6 text-center text-balance md:p-12",e),...a})}function e8({className:e,...a}){return(0,n.jsx)("div",{"data-slot":"empty-header",className:$("flex max-w-sm flex-col items-center gap-2 text-center",e),...a})}let ae=(0,_.F)("mb-2 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0",{variants:{variant:{default:"bg-transparent",icon:"flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-6"}},defaultVariants:{variant:"default"}});function aa({className:e,variant:a="default",...t}){return(0,n.jsx)("div",{"data-slot":"empty-icon","data-variant":a,className:$(ae({variant:a,className:e})),...t})}function at({className:e,...a}){return(0,n.jsx)("div",{"data-slot":"empty-title",className:$("text-lg font-medium tracking-tight",e),...a})}function an({className:e,...a}){return(0,n.jsx)("div",{"data-slot":"empty-description",className:$("text-sm/relaxed text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",e),...a})}var as=t(6419);function ai({className:e,orientation:a="horizontal",...t}){return(0,n.jsx)(as.bL,{"data-slot":"tabs","data-orientation":a,orientation:a,className:$("group/tabs flex gap-2 data-[orientation=horizontal]:flex-col",e),...t})}let al=(0,_.F)("group/tabs-list inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-muted-foreground group-data-[orientation=horizontal]/tabs:h-9 group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col data-[variant=line]:rounded-none",{variants:{variant:{default:"bg-muted",line:"gap-1 bg-transparent"}},defaultVariants:{variant:"default"}});function ar({className:e,variant:a="default",...t}){return(0,n.jsx)(as.B8,{"data-slot":"tabs-list","data-variant":a,className:$(al({variant:a}),e),...t})}function ad({className:e,...a}){return(0,n.jsx)(as.l9,{"data-slot":"tabs-trigger",className:$("relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 group-data-[variant=default]/tabs-list:data-[state=active]:shadow-sm group-data-[variant=line]/tabs-list:data-[state=active]:shadow-none dark:text-muted-foreground dark:hover:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4","group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-[state=active]:bg-transparent dark:group-data-[variant=line]/tabs-list:data-[state=active]:border-transparent dark:group-data-[variant=line]/tabs-list:data-[state=active]:bg-transparent","data-[state=active]:bg-background data-[state=active]:text-foreground dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 dark:data-[state=active]:text-foreground","after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:bottom-[-5px] group-data-[orientation=horizontal]/tabs:after:h-0.5 group-data-[orientation=vertical]/tabs:after:inset-y-0 group-data-[orientation=vertical]/tabs:after:-right-1 group-data-[orientation=vertical]/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-[state=active]:after:opacity-100",e),...a})}function ac({className:e,...a}){return(0,n.jsx)(as.UC,{"data-slot":"tabs-content",className:$("flex-1 outline-none",e),...a})}var ao=t(3078),au=t(9853),am=t(1419),ah=t(16),ap=t(6525);let ax=({...e})=>{let{theme:a="system"}=(0,ah.D)();return(0,n.jsx)(ap.l$,{theme:a,className:"toaster group",icons:{success:(0,n.jsx)(ao.A,{className:"size-4"}),info:(0,n.jsx)(au.A,{className:"size-4"}),warning:(0,n.jsx)(er.A,{className:"size-4"}),error:(0,n.jsx)(am.A,{className:"size-4"}),loading:(0,n.jsx)(ej.A,{className:"size-4 animate-spin"})},style:{"--normal-bg":"var(--popover)","--normal-text":"var(--popover-foreground)","--normal-border":"var(--border)","--border-radius":"var(--radius)"},...e})};function livingAreaDisplay(unit){let v=unit.data.livingArea;return v!==""&&v!=null&&Number.isFinite(Number(v))?Number(v).toLocaleString("ru-RU")+" м²":Number(unit.data.area)>0?Number(unit.data.area).toLocaleString("ru-RU")+" м² общая":"Площадь не указана"}function aj({unit:e}){let a=e=>""!==e&&null!=e?`${Number(e).toLocaleString("ru-RU")} м\xb2`:"Не указана";return(0,n.jsxs)("div",{className:"unit-areas",children:[(0,n.jsx)("dt",{children:"Жилая площадь"}),(0,n.jsx)("dd",{children:(0,n.jsxs)("details",{children:[(0,n.jsxs)("summary",{"aria-label":"Жилая площадь и подробности площадей",children:[(0,n.jsx)("span",{children:a(e.data.livingArea)}),(0,n.jsx)(eJ.A,{size:16})]}),(0,n.jsx)("div",{className:"unit-areas-breakdown",children:[["Общая площадь",Number(e.data.area)>0?e.data.area:""],["Площадь земли",e.data.landArea],["Площадь здания",e.data.buildingArea]].map(([e,t])=>(0,n.jsxs)("p",{children:[(0,n.jsx)("span",{children:e}),(0,n.jsx)("span",{children:a(t)})]},e))})]})})]})}t(7034);let ag={key:"notes",label:"Примечание",type:"textarea"},ab={key:"name",label:"Название",required:!0},af={agreement:[{key:"name",label:"Название"},{key:"contractNumber",label:"Номер договора"},{key:"documentDate",label:"Дата документа"},{key:"price",label:"Общая цена договора, USD"},{key:"settlementState",label:"Сверка оплаты"},{key:"signatureState",label:"Подпись документа"},{key:"notes",label:"Условия"}],sourceOverdue:[{key:"name",label:"Название"},{key:"sourceTab",label:"Вкладка источника"},{key:"sourceDate",label:"Дата источника"},{key:"asOfDate",label:"Дата расчёта"},{key:"ledgerRevision",label:"Сверка остатков"},{key:"notes",label:"Условия расчёта"}],sourceSummary:[{key:"name",label:"Название"},{key:"sourceTab",label:"Вкладка"},{key:"sourceDate",label:"Дата сверки"},{key:"cashReceived",label:"Получено деньгами, USD"},{key:"expectedOther",label:"Ожидается без Green Village, USD"},{key:"expectedGreenVillage",label:"Старый план Green Village, USD"},{key:"expectedTotal",label:"План всего, USD"},{key:"problemReceivable",label:"Проблемная задолженность, USD"},{key:"sourceSha256",label:"Версия источника"},{key:"basisText",label:"Основание расчёта"},{key:"notes",label:"Уточнения"}],historicalUnit:[{key:"cpsDetails",label:"CPS — сведения и графики источника",type:"textarea"},{...ab,label:"Старый номер юнита"},{key:"project",label:"Исторический проект",ref:"project",required:!0},{key:"client",label:"Карточка клиента",ref:"client"},{key:"clientNames",label:"Клиенты из источников",type:"textarea"},{key:"status",label:"Состояние переноса",options:["Ожидает переноса","Перенесён","Частичный перенос","Закрыт возвратом","Требует сверки"]},{key:"destinationUnit",label:"Новый юнит",ref:"unit"},{key:"destinationText",label:"Направления и подтверждения переноса",type:"textarea"},{key:"sourceReferences",label:"Источники",type:"textarea"},ag],discrepancy:[ab,{key:"entityKind",label:"Тип записи",options:["unit","project","block","client","agency","agent","deal","stage","payment","receipt","transfer"]},{key:"entityId",label:"Связанная запись",ref:"unit",required:!0},{key:"field",label:"Спорное поле",required:!0},{key:"sourceA",label:"Источник 1 — файл, лист, ячейка или дата",required:!0},{key:"valueA",label:"Значение в источнике 1",type:"textarea",required:!0},{key:"sourceB",label:"Источник 2 — файл, лист, ячейка или дата",required:!0},{key:"valueB",label:"Значение в источнике 2",type:"textarea",required:!0},{key:"status",label:"Статус проверки",options:["Требует проверки","На проверке","Отложено","Решено"]},{key:"resolution",label:"Итог проверки — принятое значение и основание",type:"textarea"},ag],project:[...Z.flatMap(e=>e.fields),{key:"cpsDetails",label:"CPS — сведения и графики источника",type:"textarea"},ab,{key:"recordType",label:"Учёт проекта",options:["Активный","Исторический"]},{key:"constructionStatus",label:"Статус строительства",options:["Не указан","Строится","Достроено"]},{key:"constructionCompletionText",label:"Плановое завершение строительства",type:"textarea"},{key:"structure",label:"Структура проекта",options:["Блоки","Виллы без блоков"]},{key:"location",label:"Район"},{key:"locationMapUrl",label:"Район на Google Maps — ссылка",type:"text"},ag],block:[{key:"cpsDetails",label:"CPS — сведения и графики источника",type:"textarea"},{key:"project",label:"Проект",ref:"project",required:!0},ab,{key:"constructionStatus",label:"Статус строительства",options:["Не указан","Строится","Достроено"]},{key:"constructionCompletionText",label:"Плановое завершение строительства",type:"textarea"},{key:"layout",label:"Шахматка",options:["Сетка","Коридор (7 колонок)"]},{key:"type",label:"Тип объекта",options:["Апартаменты","Виллы","Смешанный"]},ag],unit:[{key:"cpsDetails",label:"CPS — сведения и графики источника",type:"textarea"},{key:"inventoryStatus",label:"Учёт юнита",options:["В учёте","Не существует"]},{key:"project",label:"Проект",ref:"project",required:!0},{key:"block",label:"Блок / объект",ref:"block",required:!0},{...ab,label:"Номер юнита"},{key:"type",label:"Тип",options:["Апартаменты","Вилла","Пентхаус","Smart villa","Коммерческое помещение"]},{key:"bedrooms",label:"Количество спален",type:"number"},{key:"floor",label:"Этаж / уровни"},{key:"area",label:"Общая площадь, м\xb2",type:"number"},{key:"landArea",label:"Площадь земли, м\xb2",type:"number"},{key:"buildingArea",label:"Площадь здания, м\xb2",type:"number"},{key:"livingArea",label:"Жилая площадь, м\xb2",type:"number"},{key:"deliveryDetails",label:"Передача покупателю",type:"textarea"},{key:"price",label:"Цена предложения, USD",type:"number"},{key:"status",label:"Статус юнита",options:["Не определён","Свободен","Бронь","Продан","Перепродажа","Резерв","Резерв под перевложение","Резерв владельцев"]},{key:"clientNameSource",label:"Имя из источника — для сверки"},{key:"clientSourceText",label:"Исходная подпись клиента / агентов",type:"textarea"},{key:"databaseDetails",label:"Database 2.0 — сведения источника для сверки",type:"textarea"},{key:"reconciliationDetails",label:"Сверка юнитов — сведения источника",type:"textarea"},{key:"masterPlanUrl",label:"Ссылка на мастер-план",type:"url"},{key:"tenureType",label:"Тип владения",options:["","Лизхолд","Фрихолд"]},{key:"leaseholdYears",label:"Лизхолд, лет"},{key:"positionX",label:"Колонка на схеме",type:"number"},{key:"positionY",label:"Ряд на схеме",type:"number"},ag],agency:[ab,{key:"phone",label:"Телефон"},{key:"email",label:"Email",type:"email"},ag],agent:[{...ab,label:"Имя агента"},{key:"agency",label:"Агентство",ref:"agency",required:!0},{key:"phone",label:"Телефон"},{key:"email",label:"Email",type:"email"},ag],client:[{key:"communicationLanguage",label:"Язык общения",options:["Не указан","Русскоязычный","Англоязычный","Украинский","Польский","Польский / Английский","Украинский / русский"]},{key:"cpsDetails",label:"CPS — сведения и графики источника",type:"textarea"},{...ab,label:"Имя / название клиента"},{key:"type",label:"Тип клиента",options:["Физическое лицо","Компания"]},{key:"phone",label:"Телефон"},{key:"email",label:"Email",type:"email"},{key:"manager",label:"Ответственный менеджер"},{key:"firstName",label:"Имя по документу"},{key:"lastName",label:"Фамилия по документу"},{key:"address",label:"Адрес",type:"textarea"},{key:"citizenship",label:"Гражданство"},{key:"passportNumber",label:"Номер паспорта"},{key:"birthDate",label:"Дата рождения"},{key:"birthDetails",label:"Место и дата рождения — источник",type:"textarea"},{key:"sourceReferences",label:"Источники сведений",type:"textarea"},ag],deal:[{key:"saleType",label:"Вид продажи",options:["Продажа компании","Перепродажа инвестора"]},{key:"sellerClient",label:"Продавец",ref:"client"},{key:"individualTerms",label:"Индивидуальные условия договора",type:"textarea"},{key:"pbgRefundStatus",label:"Возврат при неполучении PBG",options:["Не указано","Предусмотрен","Не предусмотрен"]},{key:"pbgRefundTrigger",label:"Когда возникает право на возврат — дата, срок или условие",type:"textarea"},{key:"pbgRefundTerms",label:"Срок возврата денег, порядок и пункт договора",type:"textarea"},{key:"paymentScheduleMode",label:"График оплаты по договору",options:["Не указан","По датам","По этапам строительства"]},{key:"guaranteedIncomeStatus",label:"Гарантированная доходность",options:["Не указано","Есть","Нет"]},{key:"guaranteedIncomeRate",label:"Размер доходности и база расчёта"},{key:"guaranteedIncomeDuration",label:"Срок гарантированной доходности и начало периода"},{key:"contractLeaseholdYears",label:"Лизхолд по договору, лет"},{key:"contractLeaseholdEnd",label:"Дата окончания лизхолда по договору",type:"date"},{key:"contractExtensionTerms",label:"Условия продления лизхолда",type:"textarea"},{key:"penalty30Percent",label:"30 дней — штраф, %",type:"number"},{key:"penalty30Base",label:"30 дней — база расчёта",options:["Не указана","Стоимость объекта","Просроченная сумма"]},{key:"penalty60Percent",label:"60 дней — штраф, %",type:"number"},{key:"penalty60Base",label:"60 дней — база расчёта",options:["Не указана","Стоимость объекта","Просроченная сумма"]},{key:"penaltyTierMode",label:"Правило при достижении 60 дней",options:["Не указан","Заменяет","Суммируется"]},{key:"penalty100Percent",label:"100 дней — удержание при обратном выкупе, % от договора",type:"number"},{key:"bookingAmount",label:"Сумма брони по договору, USD",type:"number"},{key:"bookingRefundability",label:"Возвратность брони",options:["Не указана","Возвратная","Невозвратная","По условиям договора"]},{key:"bookingDocument",label:"Договор бронирования — документ или ссылка",type:"textarea"},{key:"bookingTerms",label:"Условия возврата / удержания брони",type:"textarea"},{key:"coBuyerNames",label:"Покупатели и со-покупатели — имена из источников",type:"textarea"},{key:"cpsDetails",label:"CPS — сведения и графики источника",type:"textarea"},{...ab,label:"Номер / название договора"},{key:"client",label:"Клиент",ref:"client",required:!0},{key:"unit",label:"Юнит",ref:"unit",required:!0},{key:"agency",label:"Агентство продажи",ref:"agency"},{key:"agent",label:"Агент продажи",ref:"agent"},{key:"price",label:"Цена сделки, USD",type:"number"},{key:"status",label:"Статус сделки",options:["Черновик","Действует","Завершена","Расторгнута"]},{key:"signatureDate",label:"Дата подписания",type:"textarea"},{key:"sourceClientStatus",label:"Статус клиента в источнике",type:"textarea"},{key:"agencySource",label:"Агентство / посредник — исходная запись",type:"textarea"},{key:"constructionTerms",label:"Привязка к этапам — условия договора",type:"textarea"},{key:"constructionAddendum",label:"Допсоглашение о привязке к этапам",type:"textarea"},{key:"penaltyTerms",label:"Неустойка — условия договора",type:"textarea"},{key:"guaranteedIncomeTerms",label:"Гарантированный доход — условия договора",type:"textarea"},{key:"contractDocument",label:"Договор — документ или ссылка",type:"textarea"},{key:"documentFolder",label:"Папка с документами",type:"textarea"},{key:"constructionDeadline",label:"Договорный срок строительства",type:"textarea"},{key:"gracePeriod",label:"Грейс-период по договору",type:"textarea"},{key:"sourceUnitType",label:"Тип и комплектация по источнику",type:"textarea"},{key:"sourceReferences",label:"Источники сведений",type:"textarea"},ag],stage:[{key:"project",label:"Проект",ref:"project"},{key:"status",label:"Состояние этапа",options:["Не указан","Не начат","В работе","Завершён"]},{key:"completedDate",label:"Фактическая дата завершения",type:"date"},{key:"block",label:"Блок / объект (если есть)",ref:"block"},{key:"number",label:"Номер этапа",type:"number"},ab,{key:"plannedPeriodText",label:"Плановый срок (например, II квартал 2027)",type:"text"},{key:"plannedDate",label:"Плановая дата завершения",type:"date"},{key:"month",label:"Плановый месяц завершения",type:"month"},ag],payment:[{key:"penaltyFor",label:"Просроченный платёж — основание штрафа",ref:"payment"},{key:"penaltyBasis",label:"Основание и расчёт штрафа",type:"textarea"},{key:"noticeReceivedDate",label:"Дата получения уведомления клиентом (+30 дней)",type:"date"},{key:"noticeReceiptReference",label:"Подтверждение получения (документ или ссылка)"},{key:"dueDate",label:"Точный срок по договору",type:"date"},{key:"rescheduledDate",label:"Новый согласованный срок",type:"date"},{key:"rescheduleReason",label:"Распоряжение о переносе — основание / ссылка",type:"textarea"},{key:"purpose",label:"Назначение платежа",options:["Не указан","Бронь","Первый взнос","Рассрочка","Штраф","Прочее"]},{key:"deal",label:"Сделка",ref:"deal",required:!0},{...ab,label:"Название платежа"},{key:"amount",label:"Сумма, USD",type:"number"},{key:"rule",label:"Основание срока",options:["Дата","Этап"]},{key:"month",label:"Месяц по договору",type:"month"},{key:"stage",label:"Строительный этап",ref:"stage"},{key:"offset",label:"Месяцев после этапа",type:"number"},{key:"status",label:"Статус платежа",options:["Ожидаем","Задержка платежа","Привязан к этапу","Перевложены в новый Green Village","Нездоровая дебиторка","К перевложению"]},ag],receipt:[{key:"resaleDeal",label:"Покрытие из перепродажи — сделка",ref:"deal"},{key:"method",label:"Способ погашения",options:["Деньги","Зачёт","Прощение долга"]},{...ab,label:"Название / номер перевода"},{key:"payment",label:"В счёт платежа",ref:"payment",required:!0},{key:"amount",label:"Сумма, USD",type:"number"},{key:"date",label:"Дата поступления",type:"date",required:!0},{key:"status",label:"Подтверждение",options:["На проверке","Подтверждено","Отменено"]},ag],transfer:[ab,{key:"from",label:"Прежняя сделка",ref:"deal",required:!0},{key:"to",label:"Новая сделка",ref:"deal",required:!0},{key:"amount",label:"Предполагаемый зачёт, USD",type:"number"},ag]};function ay(e){return{...Object.fromEntries(af[e].map(e=>[e.key,e.options?.[0]??("number"===e.type?+!!["positionX","positionY","number"].includes(e.key):"date"===e.type?new Date().toLocaleDateString("en-CA"):"")])),..."unit"===e?{leaseholdYears:"",area:"",landArea:"",buildingArea:"",livingArea:""}:{},..."payment"===e?{dueDate:"",rescheduledDate:""}:{},..."project"===e?{leaseholdStartDate:"",leaseholdEndDate:""}:{},..."stage"===e?{completedDate:"",plannedDate:""}:{},..."deal"===e?{contractLeaseholdEnd:"",bookingAmount:"",penalty30Percent:"",penalty60Percent:"",penalty100Percent:""}:{},..."transfer"===e?{status:"Черновик"}:{}}}function ak(e,a){let t=e.filter(e=>"deal"===e.kind&&e.data.unit===a&&["Действует","Завершена"].includes(String(e.data.status))),n=t.filter(e=>"Действует"===e.data.status);return 1===n.length?{deal:n[0],ambiguous:!1}:n.length>1?{deal:void 0,ambiguous:!0}:1===t.length?{deal:t[0],ambiguous:!1}:{deal:void 0,ambiguous:t.length>1}}function av(e){return!!e&&"deal"===e.kind&&"Перепродажа инвестора"!==e.data.saleType}function aN(e,a){return ak(e.filter(e=>"deal"!==e.kind||av(e)),a)}function aw({rows:e,receipts:a,amount:t,onSelect:s}){return(0,n.jsxs)("details",{className:"credit-details",children:[(0,n.jsxs)("summary",{children:[(0,n.jsx)("span",{children:"Покрыто из перепродажи ⌄"}),(0,n.jsxs)("strong",{children:[g(t)," ",(0,n.jsx)("small",{children:"USD"})]})]}),(0,n.jsx)("div",{className:"credit-breakdown",children:a.filter(e=>"Подтверждено"===e.data.status&&"Зачёт"===e.data.method&&budgetResaleReceipt(e)).map(a=>{let t=e.find(e=>e.id===a.data.resaleDeal),i=e.find(e=>e.id===t?.data.client);return(0,n.jsxs)("article",{children:[(0,n.jsxs)("b",{children:[g(budgetAmount(a))," USD \xb7 ",i?.data.name||"Покупатель"]}),(0,n.jsx)("p",{children:String(a.data.sourceKey||"").startsWith("budget-adjustment:")?a.data.notes:"Часть поступлений по перепродаже направлена на погашение первоначальной покупки. Повторного прихода денег нет."}),t&&(0,n.jsx)("button",{className:"record-link",onClick:()=>s(t),children:"Открыть перепродажу →"})]},a.id)})})]})}function aS({accrued:e,cash:a,credits:t,remaining:s}){if(![e,a,t,s].some(value=>Number(value)>0))return null;return(0,n.jsxs)("details",{className:"uw-section unit-budget",open:![e,a,t,s].every(v=>Number(v||0)===0),children:[(0,n.jsx)("summary",{style:{cursor:"pointer",fontWeight:700,fontSize:"18px"},children:"Штрафы по договору"}),(0,n.jsxs)("div",{className:"unit-budget-grid",style:{marginTop:"20px"},children:[(0,n.jsxs)("div",{children:[(0,n.jsx)("span",{children:"Начислено"}),(0,n.jsxs)("strong",{children:[g(e)," USD"]})]}),(0,n.jsxs)("div",{children:[(0,n.jsx)("span",{children:"Оплачено штрафов"}),(0,n.jsxs)("strong",{children:[g(a)," USD"]})]}),t>0&&(0,n.jsxs)("div",{children:[(0,n.jsx)("span",{children:"Зачтено / прощено штрафов"}),(0,n.jsxs)("strong",{children:[g(t)," USD"]})]}),(0,n.jsxs)("div",{children:[(0,n.jsx)("span",{children:"Осталось оплатить штрафов"}),(0,n.jsxs)("strong",{children:[g(s)," USD"]})]})]}),(0,n.jsx)("p",{className:"uw-note",children:"Штрафы учитываются сверх стоимости объекта и не погашают основной долг. Здесь показаны внесённые начисления."})]})}function aC({receipts:e,amount:a,onSelect:t}){let s=e.filter(e=>"Подтверждено"===e.data.status&&"Зачёт"===e.data.method),i=e=>/перевложени|перенос\s+(?:из|с\s)|смена юнита|замен[аы] юнита/i.test(`${e.data.name} ${e.data.notes||""}`),l=s.length>0&&s.every(i);return s.length?(0,n.jsxs)("details",{className:"credit-details",children:[(0,n.jsxs)("summary",{children:[(0,n.jsxs)("span",{children:[l?"Перевложение":"Зачтено без оплаты"," ",(0,n.jsx)("span",{"aria-hidden":"true",children:"⌄"})]}),(0,n.jsxs)("strong",{children:[g(a)," ",(0,n.jsx)("small",{children:"USD"})]}),(0,n.jsxs)("small",{className:"credit-hint",children:["Показать основание \xb7 ",s.length]})]}),(0,n.jsx)("div",{className:"credit-breakdown",children:s.map(e=>(0,n.jsxs)("article",{children:[(0,n.jsxs)("header",{children:[(0,n.jsx)("b",{children:i(e)?"Перевложение":"Неденежный зачёт"}),(0,n.jsxs)("b",{children:[g(budgetAmount(e))," USD"]})]}),(0,n.jsx)("p",{children:String(e.data.date).split("-").reverse().join(".")}),(0,n.jsx)("p",{children:e.data.name}),(0,n.jsx)("div",{className:"credit-explanation",children:(0,n.jsx)(V,{value:e.data.notes||"Основание и исходный объект пока не указаны."})}),t&&(0,n.jsx)("button",{className:"record-link",type:"button",onClick:()=>t(e),children:"Открыть операцию →"})]},e.id))})]}):(0,n.jsxs)("div",{children:[(0,n.jsx)("span",{children:"Зачтено без оплаты"}),(0,n.jsxs)("strong",{children:[g(a)," ",(0,n.jsx)("small",{children:"USD"})]})]})}const projectFinanceSnapshots=new WeakMap();
function projectFinanceIndex(rows){
 let index=projectFinanceSnapshots.get(rows);
 if(index)return index;
 const records=new Map(rows.map(row=>[row.id,row]));
 const unitsByProject=new Map(),dealsByUnit=new Map(),paymentsByDeal=new Map(),receiptsByPayment=new Map(),totals=new Map();
 function collect(groups,key,row){
  if(!key)return;
  const group=groups.get(key);
  if(group)group.push(row);else groups.set(key,[row]);
 }
 for(const row of rows){
  if(row.kind==="unit")collect(unitsByProject,row.data.project||records.get(row.data.block)?.data.project,row);
  if(row.kind==="deal")collect(dealsByUnit,row.data.unit,row);
  if(row.kind==="payment")collect(paymentsByDeal,row.data.deal,row);
  if(row.kind==="receipt")collect(receiptsByPayment,row.data.payment,row);
 }
 index={records,unitsByProject,dealsByUnit,paymentsByDeal,receiptsByPayment,totals};
 projectFinanceSnapshots.set(rows,index);
 return index;
}
function saleSignatureDate(deal){
 const raw=String(deal.data.signatureDate||"").trim();
 const local=raw.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
 const iso=local?local[3]+"-"+local[2].padStart(2,"0")+"-"+local[1].padStart(2,"0"):raw;
 const ms=Date.parse(iso+"T00:00:00Z");
 return /^\d{4}-\d{2}-\d{2}$/.test(iso)&&Number.isFinite(ms)&&new Date(ms).toISOString().slice(0,10)===iso?iso:"";
}
function unitSaleChain(deals){
 const concluded=deals.filter(deal=>["Действует","Завершена"].includes(deal.data.status));
 const originals=concluded.filter(deal=>deal.data.saleType!=="Перепродажа инвестора"&&!deal.data.sellerClient);
 const originalsByDate=originals.filter(saleSignatureDate).sort((a,b)=>saleSignatureDate(a).localeCompare(saleSignatureDate(b)));
 const primary=originals.length===1?originals[0]:originalsByDate.length===originals.length&&originals.length>1&&saleSignatureDate(originalsByDate[0])!==saleSignatureDate(originalsByDate[1])?originalsByDate[0]:null;
 const numberedResales=concluded.filter(deal=>deal.data.saleType==="Перепродажа инвестора");
 const chain=[];
 const pending=new Set(numberedResales);
 let previous=primary;
 while(previous){
  const previousDate=saleSignatureDate(previous);
  const next=[...pending].filter(deal=>{
   const date=saleSignatureDate(deal);
   return Boolean(deal.data.sellerClient)&&deal.data.sellerClient===previous.data.client&&(!date||!previousDate||date>=previousDate);
  });
  if(next.length!==1)break;
  const deal=next[0];
  pending.delete(deal);
  const oldPrice=Math.round(Number(previous.data.price)*100),newPrice=Math.round(Number(deal.data.price)*100);
  const delta=Number.isFinite(oldPrice)&&oldPrice>0&&Number.isFinite(newPrice)&&newPrice>0?newPrice-oldPrice:null;
  chain.push({deal,previous,delta,sequence:chain.length+1});
  previous=deal;
 }
 for(const deal of [...pending].sort((a,b)=>saleSignatureDate(a).localeCompare(saleSignatureDate(b)))){
  chain.push({deal,previous:null,delta:null,sequence:null});
 }
 return {primary,chain,ambiguous:originals.length>1&&!primary};
}
function projectFinanceSummary(rows,projectId){
 const {records,unitsByProject,dealsByUnit,paymentsByDeal,receiptsByPayment,totals}=projectFinanceIndex(rows);
 if(totals.has(projectId))return totals.get(projectId);
 const result={primary:[],remainingItems:[],resales:[],cash:0,remaining:0,resaleDelta:0,resaleWithDelta:0,ambiguous:0,listedOnly:0};
 const units=(unitsByProject.get(projectId)||[]).filter(unit=>unit.data.recordType!=="Исторический"&&unit.data.catalogExcluded!==true&&unit.data.catalogExcluded!=="Да").slice();
 units.sort((a,b)=>String(a.data.name||"").localeCompare(String(b.data.name||""),"ru",{numeric:true}));
 for(const unit of units){
  const deals=dealsByUnit.get(unit.id)||[];
  const {primary,chain,ambiguous}=unitSaleChain(deals);
  result.ambiguous+=Number(ambiguous);
  if(unit.data.status==="Перепродажа"&&!chain.length)result.listedOnly++;
  if(primary){
   const payments=paymentsByDeal.get(primary.id)||[];
   const receipts=payments.flatMap(payment=>receiptsByPayment.get(payment.id)||[]);
   const budget=aD([...payments,...receipts],primary);
   const item={deal:primary,unit,client:records.get(primary.data.client),block:records.get(unit.data.block),cash:Math.round(budget.cash*100),remaining:Math.round(budget.remaining*100)};
   result.primary.push(item);
   result.cash+=item.cash;
   result.remaining+=item.remaining;
   if(item.remaining>0)result.remainingItems.push(item);
  }
  for(const item of chain){
   result.resales.push({...item,unit,primary});
   if(item.delta!==null){result.resaleDelta+=item.delta;result.resaleWithDelta++}
  }
 }
 totals.set(projectId,result);
 return result;
}
function projectFinanceUnitLabel(unit){const name=String(unit?.data.name||"");return /^\d+$/.test(name)?(unit.data.type==="Вилла"?"Вилла ":unit.data.type==="Апартаменты"?"Апартамент ":"Юнит ")+name:name||"Юнит не указан"}
function projectFinancePerson(records,id){return records.get(id)?.data.name||"Не указан"}
function projectFinancePrice(deal){const price=Number(deal?.data.price);return Number.isFinite(price)&&price>0?g(price):"—"}
function projectResaleLabel(cents){return (cents>0?"+":"")+g(cents/100)}
function ProjectResaleTable({rows,items,onSelect}){
 const {records}=projectFinanceIndex(rows);
 return items.length?n.jsx("div",{className:"project-finance-table-scroll",children:n.jsxs("table",{className:"project-finance-table",children:[
  n.jsx("thead",{children:n.jsx("tr",{children:["Юнит","Первый покупатель","Продавец → покупатель","Предыдущая цена, USD","Цена перепродажи, USD","Разница, USD","Договор"].map(label=>n.jsx("th",{scope:"col",children:label},label))})}),
  n.jsx("tbody",{children:items.map(({deal,unit,primary,previous,delta,sequence})=>n.jsxs("tr",{children:[
   n.jsxs("td",{children:[n.jsx("strong",{children:projectFinanceUnitLabel(unit)}),sequence&&n.jsx("small",{children:"Перепродажа №"+sequence})]}),
   n.jsx("td",{children:projectFinancePerson(records,primary?.data.client)}),
   n.jsxs("td",{children:[n.jsx("span",{children:projectFinancePerson(records,deal.data.sellerClient)}),n.jsx("strong",{children:"→ "+projectFinancePerson(records,deal.data.client)})]}),
   n.jsx("td",{className:"amount",children:projectFinancePrice(previous)}),
   n.jsx("td",{className:"amount",children:projectFinancePrice(deal)}),
   n.jsx("td",{className:"amount",children:delta===null?"—":projectResaleLabel(delta)}),
   n.jsxs("td",{children:[n.jsx("span",{children:deal.data.name}),n.jsx("small",{children:saleSignatureDate(deal).split("-").reverse().join(".")||"Дата не указана"}),onSelect&&n.jsx("button",{type:"button",className:"record-link",onClick:()=>onSelect(deal),children:"Открыть договор →"})]})
  ]},deal.id))})
 ]})}):n.jsx("p",{className:"project-finance-note",children:"В Портфеле пока нет заключённых договоров перепродажи."});
}
function projectPaymentDatesByDeal(rows){
 const summary=rows.find(row=>row.kind==="sourceSummary"&&row.data.projectPaymentDates?.schemaVersion===1);
 return summary?.data.projectPaymentDates.byDeal||{};
}
function projectPaymentDatesForDeal(datesByDeal,dealId){
 const dates=datesByDeal[dealId];
 if(!Array.isArray(dates))return [];
 return [...new Set(dates.filter(date=>{
  if(typeof date!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(date))return false;
  const timestamp=Date.parse(date+"T00:00:00Z");
  return Number.isFinite(timestamp)&&new Date(timestamp).toISOString().slice(0,10)===date;
 }))].sort();
}
function ProjectPaymentDateCell({datesByDeal,dealId}){
 const dates=projectPaymentDatesForDeal(datesByDeal,dealId);
 return n.jsx("td",{className:"project-payment-dates",children:dates.length
  ?dates.map(date=>n.jsx("time",{dateTime:date,children:constructionDateText(date)},date))
  :"—"});
}
function PrimaryDealTable({items,onSelect,datesByDeal}){
 const showDates=datesByDeal!==undefined;
 return items.length?n.jsx("div",{className:"project-finance-table-scroll",children:n.jsxs("table",{className:"project-finance-table",children:[
  n.jsx("thead",{children:n.jsx("tr",{children:["Юнит / первый покупатель","Договор","Цена договора, USD","Получено, USD","Осталось, USD",...(showDates?["Дата платежа"]:[]),""].map(label=>n.jsx("th",{scope:"col",children:label},label))})}),
  n.jsx("tbody",{children:items.map(item=>n.jsxs("tr",{children:[
   n.jsxs("td",{children:[n.jsx("strong",{children:projectFinanceUnitLabel(item.unit)}),n.jsx("span",{children:item.client?.data.name||"Клиент не указан"}),item.block&&n.jsx("small",{children:item.block.data.name})]}),
   n.jsx("td",{children:item.deal.data.name}),
   n.jsx("td",{className:"amount",children:projectFinancePrice(item.deal)}),
   n.jsx("td",{className:"amount",children:g(item.cash/100)}),
   n.jsx("td",{className:"amount",children:g(item.remaining/100)}),
   showDates&&n.jsx(ProjectPaymentDateCell,{datesByDeal,dealId:item.deal.id}),
   n.jsx("td",{children:n.jsx("button",{type:"button",className:"record-link",onClick:()=>onSelect(item.deal),children:"Открыть договор →"})})
  ]},item.deal.id))})
 ]})}):n.jsx("p",{className:"project-finance-note",children:"Нет записей по выбранному показателю."});
}
function projectCustomerFinance(rows,project){
 const data=sourceFinanceSummaryRecord(rows)?.data;
 const key=project.data.sourceProjectName||project.data.name;
 const total=data?.projectTotals?.find(row=>!row.isLegacy&&row.project===key);
 if(!total||!Number.isFinite(total.cash))return null;
 return {total,checkedDate:sourceFinanceCheckedDate(data),parts:verifiedProjectFinanceParts(data,total)};
}

const financierLedgerCache=new WeakMap();
const handoverArrangementCache=new WeakMap();
const handoverPaymentLabel="При передаче ключей";
const constructionPaymentLabel="После завершения строительства";

function handoverAgreementLabel(agreement){
 return agreement?.when==="constructionComplete"?constructionPaymentLabel:handoverPaymentLabel;
}

function handoverArrangements(rows){
 if(!handoverArrangementCache.has(rows)){
  const data=sourceFinanceSummaryRecord(rows)?.data.handoverPaymentArrangements;
  const source=data?.schemaVersion===1?data:{};
  const records=new Map(rows.filter(row=>row.kind==="deal").map(row=>[row.id,row]));
  const byDeal=new Map(Object.entries(source.byDeal||{}).filter(([id,agreement])=>{
   const deal=records.get(id);
   return agreement.when==="constructionComplete"&&deal?.data.status==="Действует"&&
    deal.data.unit===agreement.unitId&&deal.data.client===agreement.clientId;
  }));
  handoverArrangementCache.set(rows,{byPayment:source.byPayment||{},byDeal});
 }
 return handoverArrangementCache.get(rows);
}

function handoverPaymentArrangement(rows,payment){
 const data=payment.data,{byDeal,byPayment}=handoverArrangements(rows);
 const construction=byDeal.get(data.deal);
 if(construction&&data.purpose!=="Штраф"&&!isSupersededPayment(payment)&&
   !["К перевложению","Перевложены в новый Green Village"].includes(data.status)&&y(rows,payment)>0)return construction;
 const agreement=byPayment[payment.id];
 return agreement&&agreement.dealId===data.deal&&agreement.sourceDueDate===data.dueDate&&
  Number(data.amount)===agreement.amountUSD&&!data.rescheduledDate&&y(rows,payment)>0?agreement:null;
}

function constructionSourceMatch(row,byDeal){
 if(!byDeal.size)return null;
 const client=clientSearchText(row.client||row.counterparty).trim();
 for(const [dealId,agreement] of byDeal){
  if(row.dealId){if(row.dealId===dealId&&row.unitId===agreement.unitId)return [dealId,agreement];continue;}
  if(row.clientId?row.clientId!==agreement.clientId:!agreement.sourceNames.includes(client))continue;
  if(row.unitId){if(row.unitId===agreement.unitId)return [dealId,agreement];continue;}
  const unit=String(row.unitLabel||row.unit||"").toLowerCase().replace(/\s+/g,"");
  if(clientSearchText(row.project).trim()===clientSearchText(agreement.sourceProject).trim()&&unit===agreement.sourceUnit)return [dealId,agreement];
 }
 return null;
}

function handoverArrangementCaption(agreement){
 return "Устная договорённость от "+constructionDateText(agreement.confirmedDate);
}

function financierLedger(rows){
 const data=sourceFinanceSummaryRecord(rows)?.data;
 const plan=data?.financierOpenBalances,cash=data?.financierProjectReceipts;
 if(plan?.schemaVersion!==1||cash?.schemaVersion!==1||!Array.isArray(plan.rows)||!Array.isArray(cash.rows)||!Array.isArray(cash.columns)||!plan.source?.sha256||plan.source.sha256!==cash.source?.sha256)return null;
 if(financierLedgerCache.has(rows))return financierLedgerCache.get(rows);
 const {byDeal,byPayment}=handoverArrangements(rows);
 const projects=new Map(),units=new Map(),agreements=new Map();
 const entry=()=>({cash:[],plan:[]});
 const group=(map,key)=>{if(!map.has(key))map.set(key,entry());return map.get(key);};
 const withConstructionDeal=(row,open)=>{
  const match=constructionSourceMatch(row,byDeal);
  if(!match)return row;
  const [dealId,agreement]=match;
  return {...row,dealId,clientId:agreement.clientId,...(open&&row.amountUSD>0&&
   !row.isLegacy&&!/штраф|неустойк|пен[ия]/i.test(row.article||"")?{handoverAgreement:agreement}:{})};
 };
 const bySourceCash=cash.rows.map(values=>withConstructionDeal(Object.fromEntries(cash.columns.map((key,index)=>[key,values[index]])),false));
 const handovers=new Map();
 for(const [paymentId,agreement] of Object.entries(byPayment)){
  const payment=rows.find(row=>row.id===paymentId&&row.kind==="payment");
  if(!payment||!handoverPaymentArrangement(rows,payment))continue;
  const matches=plan.rows.filter(row=>row.dealId===agreement.dealId&&row.unitId===agreement.unitId&&
    row.dueDate===agreement.sourceDueDate&&row.amountUSD>0&&row.amountUSD<=agreement.amountUSD);
  if(matches.length===1)handovers.set(matches[0],agreement);
 }
 const planRows=plan.rows.map(row=>{
  const mapped=withConstructionDeal(row,true);
  return !mapped.handoverAgreement&&handovers.has(row)?{...mapped,handoverAgreement:handovers.get(row)}:mapped;
 });
 for(const [type,items] of [["cash",bySourceCash],["plan",planRows]]){
  for(const item of items){
   if(!Number.isFinite(item.amountUSD))continue;
   if(item.project)group(projects,item.project)[type].push(item);
   if(item.unitId)group(units,item.unitId)[type].push(item);
   if(item.wholeHotelAgreementId)group(agreements,item.wholeHotelAgreementId)[type].push(item);
  }
 }
 const cashExceptions=new Map((cash.sourceExceptions||[]).map(row=>[row.sourceRow,row.kind]));
 const checkedOn=verifiedFinancierDate(cash.rowLocatorAudit?.verifiedSourceModifiedTime)||plan.asOfDate;
 const ledger={projects,units,agreements,source:plan.source,asOfDate:plan.asOfDate,checkedOn,planRows,cashRows:bySourceCash,cashExceptions,unassigned:bySourceCash.filter(row=>!row.project||row.project==="Не указан в источнике")};
 financierLedgerCache.set(rows,ledger);
 return ledger;
}

function verifiedFinancierDate(value){
 const time=Date.parse(value||"");
 return Number.isFinite(time)?new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Makassar",year:"numeric",month:"2-digit",day:"2-digit"}).format(time):"";
}

function PortfolioVerification({label,date,href}){
 const content=[n.jsx("span",{"aria-hidden":true,children:"✓"}),n.jsx("span",{children:label}),date&&n.jsx("time",{dateTime:date,children:constructionDateText(date)})];
 return /^https:\/\//i.test(href||"")?n.jsxs("a",{className:"portfolio-verification",href,target:"_blank",rel:"noopener noreferrer",children:content}):
  n.jsxs("span",{className:"portfolio-verification",children:content});
}

function FinancierVerification({ledger,label="Суммы сверены с Финансистом"}){
 return ledger?n.jsx(PortfolioVerification,{label,date:ledger.checkedOn,href:ledger.source.url||sourceFinanceDefaultUrl}):null;
}

function financierHasOverdue(row,day){
 if(row.isLegacy||row.handoverAgreement||!row.dueDate||row.amountUSD<=0)return false;
 const age=(Date.parse(day+"T00:00:00Z")-Date.parse(row.dueDate+"T00:00:00Z"))/86400000;
 return age>30;
}

function financierRowsFor(ledger,unit,deal,clientId,unlinkedOnly=false){
 const entry=ledger?.units.get(unit?.id);
 if(!entry)return null;
 if(!deal&&!clientId)return entry;
 const person=clientId||deal?.data.client;
 const matches=item=>{
  if(unlinkedOnly&&item.dealId)return false;
  return item.dealId&&deal?item.dealId===deal.id:person&&item.clientId===person;
 };
 const cash=entry.cash.filter(matches),plan=entry.plan.filter(matches);
 return cash.length||plan.length?{cash,plan}:null;
}

const financierMetrics=[
 ["cash","Получено по Финансисту"],
 ["plan","Осталось получить"],
 ["overdue","Из них просрочено"]
];

function financierMetricRows(entry,metric,day){
 return metric==="overdue"?entry.plan.filter(row=>financierHasOverdue(row,day)):entry[metric];
}

function FinancierLedgerTable({rows,metric,ledger}){
 if(!rows.length)return n.jsx("p",{className:"project-finance-note",children:"В Финансисте нет строк на эту сумму."});
 const cash=metric==="cash",dateKey=cash?"date":"dueDate";
 const ordered=[...rows].sort((a,b)=>String(a[dateKey]||"9999").localeCompare(String(b[dateKey]||"9999"))||a.sourceRow-b.sourceRow);
 const columns=["Юнит","Клиент",cash?"Дата в Финансисте":"Дата по плану","Сумма, USD","Статья","Строка"];
 const source=ledger.source.url||sourceFinanceDefaultUrl;
 const cashNotes={commissionTransit:"Комиссия на транзитном счёте",futurePaidDate:"В Финансисте отмечено оплачено. Дата в записи требует сверки."};
 return n.jsx("div",{className:"project-finance-table-scroll",children:n.jsxs("table",{className:"project-finance-table",children:[
  n.jsx("thead",{children:n.jsx("tr",{children:columns.map(label=>n.jsx("th",{scope:"col",children:label},label))})}),
  n.jsx("tbody",{children:ordered.map(row=>n.jsxs("tr",{children:[
   n.jsx("td",{children:row.unitLabel||row.projectUnit||"—"}),n.jsx("td",{children:row.client||"—"}),
   n.jsxs("td",{children:!cash&&row.handoverAgreement?[handoverAgreementLabel(row.handoverAgreement),n.jsx("small",{children:handoverArrangementCaption(row.handoverAgreement)+(row.dueDate?" · в Финансисте "+constructionDateText(row.dueDate):"")})]:[constructionDateText(row[dateKey]),!cash&&row.verifiedContractDueDate&&row.verifiedContractDueDate!==row.dueDate&&n.jsx("small",{children:"По договору "+constructionDateText(row.verifiedContractDueDate)}),!cash&&row.sourceDueDate&&!row.dueDate&&n.jsx("small",{children:"Уточняется · в источнике "+row.sourceDueDate})]}),
   n.jsx("td",{className:"amount",children:g(row.amountUSD)}),n.jsxs("td",{children:[row.article||"—",cash&&cashNotes[ledger.cashExceptions.get(row.sourceRow)]&&n.jsx("small",{children:cashNotes[ledger.cashExceptions.get(row.sourceRow)]})]}),
   n.jsx("td",{children:n.jsx("a",{className:"record-link",href:source.split("&range=")[0]+"&range=A"+row.sourceRow+":U"+row.sourceRow,target:"_blank",rel:"noopener noreferrer",children:row.sourceRow+" ↗"})})
  ]},row.sourceRow))}),
  n.jsx("tfoot",{children:n.jsxs("tr",{children:[n.jsx("th",{scope:"row",colSpan:3,children:"Итого"}),n.jsx("td",{className:"amount",children:g(sourceOverdueTotal(rows))}),n.jsx("td",{colSpan:2})]})})
 ]})});
}

function FinancierCashAllocation({rows}){
 const cards=[],agreements=[],unassigned=[];
 for(const row of rows){
  if(row.wholeHotelAgreementId)agreements.push(row);
  else if(row.unitId)cards.push(row);
  else unassigned.push(row);
 }
 const groups=[
  ["По карточкам юнитов",cards],
  ["По общим договорам",agreements],
  ["Без привязки к юниту",unassigned]
 ].filter(([,items])=>items.length);
 if(!groups.length)return null;
 return n.jsx("dl",{className:"project-cash-breakdown","aria-label":"Как поступления распределены по карточкам",
  children:groups.map(([label,items])=>n.jsxs("div",{children:[
   n.jsx("dt",{children:label}),n.jsx("dd",{children:csMoney(sourceOverdueTotal(items))})
  ]},label))
 });
}

const sourceFinanceDefaultUrl="https://docs.google.com/spreadsheets/d/1XSnB7VtrumKS61s52-DxRcJwsaYTYHPA1_j2LqE_5Bk/edit#gid=0";

function InventoryVerification({rows,units,project}){
 const audit=sourceFinanceSummaryRecord(rows)?.data.inventoryMatchAudit;
 if(audit?.schemaVersion!==1)return null;
 const evidence=project?audit.byProject?.[project.id]:audit.catalogue;
 if(evidence?.count!==units.length)return null;
 const snapshot=[...units].sort((a,b)=>a.id.localeCompare(b.id)).map(unit=>[unit.id,unit.data.name||"",unit.data.block||"",unit.data.project||""]);
 return manualReviewFingerprint(JSON.stringify(snapshot))===evidence.signature?n.jsx(PortfolioVerification,{
  label:"Состав юнитов сверён с шахматкой",date:audit.asOfDate,href:audit.sourceUrl
 }):null;
}

function FinancierProjectPanel({project,units,ledger,rows,onSelect}){
 const [selected,setSelected]=C.useState(null);
 const today=usePortfolioBaliDate();
 const name=project.data.sourceProjectName||project.data.name;
 const entry=name==="Green Village"&&project.data.recordType!=="Исторический"?null:ledger.projects.get(name);
 const buckets=entry?[...new Set([...entry.cash,...entry.plan].map(row=>row.projectPart).filter(Boolean))]:[];
 const includeParts=buckets.length>1&&[...entry.cash,...entry.plan].every(row=>buckets.includes(row.projectPart));
 const groups=includeParts?buckets.sort((a,b)=>Number(b===name)-Number(a===name)||a.localeCompare(b)).map(part=>({label:part,cash:entry.cash.filter(row=>row.projectPart===part),plan:entry.plan.filter(row=>row.projectPart===part)})):[{label:"",...(entry||{cash:[],plan:[]})}];
 const title=portfolioProjectDisplayName(project);
 const detailId="financier-project-"+project.id;
 const resale=projectFinanceSummary(rows,project.id);
 const priorFinance=projectCustomerFinance(rows,project);
 const selectedGroup=groups.find(group=>group.label===selected?.label);
 const detail=selectedGroup&&financierMetricRows(selectedGroup,selected.metric,today);
 const showDetail=detail&&(selected.metric!=="overdue"||sourceOverdueTotal(detail)>0);
 const metrics=financierMetrics.map(([metric,label])=>[metric,metric==="cash"?"Получено":label]);
 return n.jsxs("section",{className:"project-finance-pilot","aria-label":"Финансовая сводка "+title,children:[
  groups.map(group=>n.jsxs("div",{className:includeParts?"project-split-finance-line":undefined,children:[
   group.label&&n.jsx("strong",{className:"project-split-finance-label",children:group.label}),
   n.jsx("div",{className:"project-finance-metrics project-sale-metrics",children:metrics.map(([metric,label])=>{
    const amount=sourceOverdueTotal(financierMetricRows(group,metric,today));
    if(metric==="overdue"&&amount<=0)return null;
    const open=selected?.metric===metric&&selected.label===group.label;
    return n.jsxs("button",{type:"button",className:"project-finance-metric "+(metric==="plan"?"remaining":metric)+(open?" selected":""),"aria-expanded":open,"aria-controls":detailId,
     onClick:()=>setSelected(open?null:{metric,label:group.label}),children:[n.jsx("span",{children:label}),n.jsx("strong",{children:entry?[g(amount),n.jsx("small",{children:" USD"},"usd")]:"—"}),n.jsx("span",{className:"project-finance-chevron","aria-hidden":true,children:open?"⌃":"⌄"})]},metric);
   })})
  ]},group.label)),
  n.jsxs("div",{className:"project-verification-row",children:[entry&&n.jsx(FinancierVerification,{ledger}),n.jsx(InventoryVerification,{rows,units,project})]}),
  showDetail&&n.jsxs("div",{id:detailId,className:"project-finance-detail",children:[
   n.jsxs("div",{className:"project-finance-detail-heading",children:[n.jsx("h3",{children:metrics.find(([metric])=>metric===selected.metric)[1]+" · "+(selected.label||title)}),n.jsx("button",{type:"button",className:"project-finance-close",onClick:()=>setSelected(null),children:"Скрыть ×"})]}),
   selected.metric==="cash"&&n.jsx(FinancierCashAllocation,{rows:detail}),
   selected.metric==="overdue"&&n.jsx("p",{className:"project-finance-note",children:"Платежи, просроченные более чем на 30 дней по графику Финансиста. Сумма входит в остаток."}),
   n.jsx(FinancierLedgerTable,{rows:detail,metric:selected.metric,ledger}),
   n.jsx(ProjectFinanceUpdated,{date:ledger.asOfDate}),
   selected.metric==="cash"&&priorFinance&&(priorFinance.total.transitCashInUSD>0||priorFinance.total.transitCashOutUSD>0)&&n.jsxs("details",{className:"project-finance-basis",children:[
    n.jsx("summary",{children:"Распределение поступлений между проектами"}),n.jsx(ProjectCustomerFinanceDetail,{finance:priorFinance})
   ]})
  ]}),
  resale.resales.length>0&&n.jsxs("details",{className:"project-finance-basis",children:[
   n.jsxs("summary",{children:["Перепродажа",resale.resaleWithDelta?" · "+projectResaleLabel(resale.resaleDelta):""]}),
   n.jsx(ProjectResaleTable,{rows,items:resale.resales,onSelect})
  ]})
 ]});
}

function financierDealCash(rows,deal){
 const entry=financierRowsFor(financierLedger(rows),{id:deal.data.unit},deal);
 return entry?sourceOverdueTotal(entry.cash):null;
}

function financierDealReceiptLabel(amount){
 return amount===null?"Деньги по сделке":"Получено по Финансисту";
}

function verifiedDocumentRefs(rows,deal){
 const review=sourceFinanceSummaryRecord(rows)?.data.verifiedDealDocuments;
 return review?.schemaVersion===1?review.byDeal?.[deal.id]:null;
}

function paymentVerificationNote(documents){
 return documents?.find(document=>document.paymentVerification==="pending")?.terms||"";
}

function FinancierUnitLedger({ledger,entry,title="Расчёты по Финансисту"}){
 const day=usePortfolioBaliDate();
 if(!entry)return null;
 return n.jsxs("section",{className:"unit-cash-attribution","aria-label":title,children:[
  n.jsx("h3",{children:title}),
  n.jsx(FinancierVerification,{ledger,label:"Расчёты сверены"}),
  n.jsx("dl",{children:financierMetrics.flatMap(([metric,label])=>{
   const amount=sourceOverdueTotal(financierMetricRows(entry,metric,day));
   return metric==="overdue"&&amount===0?[]:[n.jsxs("div",{children:[
    n.jsx("dt",{children:label}),n.jsx("dd",{children:csMoney(amount)})
   ]},metric)];
  })}),
  entry.plan.some(row=>row.handoverAgreement?.when==="constructionComplete")&&n.jsx("p",{className:"project-finance-note",children:
   constructionPaymentLabel+" · "+csMoney(sourceOverdueTotal(entry.plan.filter(row=>row.handoverAgreement?.when==="constructionComplete")))}),
  [["cash","Поступления"],["plan","Открытые платежи"]].map(([metric,label])=>entry[metric].length>0&&n.jsxs("details",{children:[
   n.jsx("summary",{children:label}),n.jsx(FinancierLedgerTable,{rows:entry[metric],metric,ledger})
  ]},metric))
 ]});
}

function ProjectFinanceUpdated({date}){
 return date?n.jsxs("p",{className:"project-finance-updated",children:["Обновлено ",n.jsx("time",{dateTime:date,children:constructionDateText(date)})]}):null;
}

function verifiedUnitCashAllocation(rows){
 const source=sourceFinanceSummaryRecord(rows)?.data;
 const audit=source?.cashTransitAudit;
 const allocation=source?.unitCashTransitAllocation;
 const basis=allocation?.sourceAudit;
 return allocation?.schemaVersion===1&&allocation.currency==="USD"&&basis?.factSHA256&&
  basis.factSHA256===audit?.factSHA256&&basis.financierSHA256===audit.financierSHA256&&
  basis.moveCount===audit.allocatedMoveCount&&basis.amountUSD===audit.allocatedUSD?allocation:null;
}

function UnitCashAttribution({unit,rows}){
 const allocation=verifiedUnitCashAllocation(rows);
 const entry=allocation?.byUnit?.[unit.id];
 if(!entry||!Number.isFinite(entry.incomingUSD)||!Number.isFinite(entry.outgoingUSD))return null;
 const {dealsByUnit,paymentsByDeal,receiptsByPayment}=projectFinanceIndex(rows);
 const budgetDeals=(dealsByUnit.get(unit.id)||[]).filter(deal=>deal.data.saleType!=="Перепродажа инвестора"&&
  ["Действует","Завершена","Расторгнута"].includes(deal.data.status));
 const direct=budgetDeals.reduce((cents,deal)=>{
  const payments=paymentsByDeal.get(deal.id)||[];
  const receipts=payments.flatMap(payment=>receiptsByPayment.get(payment.id)||[]);
  return cents+Math.round(aD([...payments,...receipts],deal).cash*100);
 },0)/100;
 const attributed=Math.round((direct+entry.incomingUSD-entry.outgoingUSD)*100)/100;
 const entries=[
  ["Оплаты в карточке",direct],
  ["Отнесено из прежних оплат",entry.incomingUSD],
  ["Перенесено на другие юниты",entry.outgoingUSD],
  ["По сверенным оплатам и переносам",direct>0&&attributed>0?attributed:0]
 ].filter(([,amount])=>amount>0);
 return n.jsxs("section",{className:"unit-cash-attribution",children:[
  n.jsx("h3",{children:"Поступления с учётом переводов"}),
  n.jsx("dl",{children:entries.map(([label,amount])=>n.jsxs("div",{children:[
   n.jsx("dt",{children:label}),n.jsx("dd",{children:g(amount)+" USD"})
  ]},label))}),
  n.jsx(ProjectFinanceUpdated,{date:allocation.checkedOn})
 ]});
}

function ProjectCustomerFinanceDetail({finance}){
 const {total,checkedDate}=finance;
 return n.jsxs("div",{className:"project-receipts-explanation",children:[
  n.jsxs("p",{children:["Учтено по проекту ",n.jsx("strong",{children:g(total.cash)+" USD"})]}),
  total.transitCashInUSD>0&&n.jsxs("p",{children:["Из ранее учтённых поступлений отнесено к проекту ",n.jsx("strong",{children:g(total.transitCashInUSD)+" USD"})]}),
  total.transitCashOutUSD>0&&n.jsxs("p",{children:["Перенесено в другие проекты ",n.jsx("strong",{children:g(total.transitCashOutUSD)+" USD"})]}),
  n.jsx(ProjectFinanceUpdated,{date:checkedDate})
 ]});
}

function SplitProjectCustomerFinance({project,finance}){
 return n.jsxs("section",{className:"project-finance-pilot project-split-finance","aria-label":"Финансовая сводка "+portfolioProjectDisplayName(project),children:[
  finance.parts.map(part=>n.jsxs("div",{className:"project-split-finance-line",children:[
   n.jsx("strong",{className:"project-split-finance-label",children:part.label}),
   n.jsx("div",{className:"project-split-finance-values",children:[["Получено от клиентов",part.cashUSD,"cash"],["Осталось получить",part.expectedUSD,"remaining"]].map(([label,amount,key])=>
    n.jsxs("div",{className:"project-finance-metric "+key,children:[n.jsx("span",{children:label}),n.jsxs("strong",{children:[g(amount),n.jsx("small",{children:" USD"})]})]},label))})
  ]},part.label)),
  n.jsx(ProjectFinanceUpdated,{date:finance.checkedDate})
 ]});
}

function ProjectFinancePilot({project,units,rows,onSelect}){
 const [active,setActive]=C.useState("");
 const ledger=financierLedger(rows);
 if(ledger)return n.jsx(FinancierProjectPanel,{project,units,rows,ledger,onSelect});
 const finance=projectCustomerFinance(rows,project);
 if(project.id==="b6f0b021-e5b0-40c3-9b90-7b21c6b915d6")return n.jsx(UCompanyFinance,{project,rows,onSelect,finance});
 if(finance?.parts.length)return n.jsx(SplitProjectCustomerFinance,{project,finance});
 const totals=projectFinanceSummary(rows,project.id);
 const labels={cash:"Получено",remaining:"Осталось получить",resale:"Перепродажа"};
 const values={cash:finance?g(finance.total.cash):totals.primary.length?g(totals.cash/100):null,remaining:totals.primary.length?g(totals.remaining/100):null,resale:totals.resaleWithDelta?projectResaleLabel(totals.resaleDelta):null};
 const visibleMetrics=totals.resales.length?["cash","remaining","resale"]:["cash","remaining"];
 const detailId="project-finance-"+project.id;
 return n.jsxs("div",{className:"project-finance-pilot",children:[
  n.jsx("div",{className:"project-finance-metrics project-sale-metrics","aria-label":"Финансовая сводка "+project.data.name,children:visibleMetrics.map(key=>n.jsxs("button",{
   type:"button",className:"project-finance-metric "+key+(active===key?" selected":""),"aria-expanded":active===key,"aria-controls":detailId,
   onClick:()=>setActive(active===key?"":key),children:[n.jsx("span",{children:labels[key]}),n.jsx("strong",{children:values[key]===null?"—":[values[key],n.jsx("small",{children:" USD"},"usd")]}),n.jsx("span",{className:"project-finance-chevron","aria-hidden":true,children:active===key?"⌃":"⌄"})]
  },key))}),
  visibleMetrics.includes(active)&&n.jsxs("section",{id:detailId,className:"project-finance-detail","aria-label":labels[active]+" · "+project.data.name,children:[
    n.jsxs("div",{className:"project-finance-detail-heading",children:[n.jsx("h3",{children:labels[active]+" · "+project.data.name}),n.jsx("button",{type:"button",className:"project-finance-close",onClick:()=>setActive(""),children:"Скрыть ×"})]}),
    active==="cash"&&finance&&n.jsx(ProjectCustomerFinanceDetail,{finance}),
    n.jsx("p",{className:"project-finance-note",children:active==="resale"?"Разница между ценой перепродажи по договору и ценой, по которой продавец приобрёл юнит.":"Ниже суммы по карточкам первичных сделок. В остаток входит непогашенная часть цены после оплат и зачётов."}),
    active==="resale"?n.jsxs(n.Fragment,{children:[
     n.jsx(ProjectResaleTable,{rows,items:totals.resales,onSelect}),
     totals.resaleWithDelta<totals.resales.length&&n.jsx("p",{className:"project-finance-note",children:"У "+totals.resales.filter(item=>item.delta===null).length+" сделок нужно сверить предыдущий договор или цену."}),
     totals.listedOnly>0&&n.jsx("p",{className:"project-finance-note",children:"Юнитов на перепродаже без внесённого договора: "+totals.listedOnly+"."})
    ]}):n.jsxs(n.Fragment,{children:[
     n.jsx(PrimaryDealTable,{items:active==="cash"?totals.primary:totals.remainingItems,onSelect,datesByDeal:active==="remaining"?projectPaymentDatesByDeal(rows):undefined}),
     totals.ambiguous>0&&n.jsx("p",{className:"project-finance-note",children:"Первичный договор требует уточнения по юнитам: "+totals.ambiguous+"."})
    ]})
  ]})
 ]});
}

function projectCompanySourceSummary(rows,projectId){
 const candidates=rows.filter(r=>r.kind==='sourceCompanyFinance'&&r.data.schemaVersion===1&&r.data.project===projectId&&r.data.currency==='USD').sort((a,b)=>String(b.data.asOfDate).localeCompare(String(a.data.asOfDate))||Number(b.version||0)-Number(a.version||0));
 return candidates.find(r=>{const d=r.data,t=d.totals;if(!t||!Number.isFinite(d.cashNetUSD))return false;const keys=['sourceClientCashGrossIncludingRetainedDeposit','clientPaidDirectToAgent','investorPrincipalCashPaidOut','investorProfitCashPaidOut'];return keys.every(k=>Number.isFinite(t[k])&&t[k]>=0)&&Math.round(d.cashNetUSD*100)===Math.round(t.sourceClientCashGrossIncludingRetainedDeposit*100)-Math.round(t.clientPaidDirectToAgent*100)-Math.round(t.investorPrincipalCashPaidOut*100)-Math.round(t.investorProfitCashPaidOut*100)})||null;
}
function UCompanyFinance({project,rows,onSelect,finance}){
 const[open,setOpen]=C.useState(''),s=projectFinanceSummary(rows,project.id),p=s.primary.filter(x=>x.deal.data.saleType==='Продажа компании'),remaining=p.reduce((a,x)=>a+x.remaining,0),late=overduePayments(rows).filter(x=>x.project.id===project.id&&x.deal.data.saleType==='Продажа компании').reduce((a,x)=>a+x.remaining,0),source=projectCompanySourceSummary(rows,project.id),d=source?.data;
 const remainingDeals=open==='remaining'?p.filter(x=>x.remaining>0):[];
 const datesByDeal=open==='remaining'?projectPaymentDatesByDeal(rows):{};
 return n.jsxs('div',{className:'project-finance-pilot',children:[
 n.jsx('div',{className:'project-finance-metrics',children:[['cash',finance?'Получено от клиентов':'Получено компанией',finance?g(finance.total.cash)+' USD':d?g(d.cashNetUSD)+' USD':'На сверке'],['remaining','Осталось получить',g(remaining/100)+' USD'],...(late>0?[['late','Из них просрочено',g(late/100)+' USD']]:[]),...(s.resales.length?[['resale','Перепродажа',s.resaleWithDelta?projectResaleLabel(s.resaleDelta)+' USD':'—']]:[])].map(([key,label,value])=>n.jsxs('button',{className:'project-finance-metric',type:'button','aria-expanded':open===key,onClick:()=>setOpen(open===key?'':key),children:[n.jsx('span',{children:label}),n.jsx('strong',{children:value})]},key))}),
 n.jsxs('details',{className:'project-finance-basis',children:[
  n.jsx('summary',{className:'source-finance-calculation-toggle',children:'Что входит в суммы'}),
  d&&n.jsx('p',{className:'project-finance-scope',children:'Денежные поступления после расчётов с прежними инвесторами показаны внутри расшифровки.'}),
  n.jsx('p',{className:'project-finance-scope',children:d?'Остаток и просрочка рассчитаны по внесённым продажам компании.':'Поступления, остаток и просрочка относятся к внесённым продажам компании. Назначения части поступлений и возвратов уточняются.'})
 ]}),
 open==='cash'&&n.jsxs('div',{className:'project-finance-detail',children:[
 finance&&n.jsx(ProjectCustomerFinanceDetail,{finance}),
 d?n.jsxs('div',{children:[n.jsx('p',{children:d.scopeText}),n.jsx('p',{children:'Сверено по источникам на '+String(d.sourceDate||d.asOfDate).split('-').reverse().join('.')+'.'}),...(d.detailRows||[]).map(x=>n.jsxs('p',{children:[x.label+': ',n.jsx('strong',{children:g(x.amountUSD)+' USD'})]},x.key)),n.jsx('p',{children:d.explanation}),n.jsx('p',{children:d.depositNote}),...(d.separateRows||[]).map(x=>n.jsx('p',{children:x.label+': '+g(x.amountUSD)+' USD'},x.key)),...(d.sources||[]).filter(x=>/^https:\/\//.test(x.url)).map((x,i)=>n.jsx('a',{href:x.url,target:'_blank',rel:'noopener noreferrer',className:'record-link',children:x.label+' ↗'},i))]}):n.jsx('p',{children:'Получатели и возвраты требуют сверки; подтверждённый итог компании пока не установлен.'}),
 n.jsx('p',{children:'Денежные оплаты клиентов по внесённым сделкам до расчётов с прежними инвесторами:'}),
 ...s.primary.map(x=>n.jsxs('p',{children:[projectFinanceUnitLabel(x.unit)+' · '+(x.client?.data.name||'Не указан')+' · '+(x.deal.data.saleType||'Тип сделки не указан')+' · '+g(x.cash/100)+' USD ',n.jsx('button',{className:'record-link',onClick:()=>onSelect(x.deal),children:'Открыть договор'})]},x.deal.id))]}),
 open==='remaining'&&n.jsxs('div',{className:'project-finance-detail',children:[
  n.jsx('p',{children:'Неоплаченный остаток цены заключённых договоров после подтверждённых оплат и зачётов. Переплаты одного клиента не гасят долг другого.'}),
  remainingDeals.length>0&&n.jsx('div',{className:'project-finance-table-scroll',children:n.jsxs('table',{className:'project-finance-table',children:[
   n.jsx('thead',{children:n.jsx('tr',{children:['Юнит','Клиент','Осталось, USD','Дата платежа'].map(label=>n.jsx('th',{scope:'col',children:label},label))})}),
   n.jsx('tbody',{children:remainingDeals.map(item=>n.jsxs('tr',{children:[
    n.jsx('td',{children:projectFinanceUnitLabel(item.unit)}),
    n.jsx('td',{children:item.client?.data.name||'—'}),
    n.jsx('td',{className:'amount',children:g(item.remaining/100)}),
    n.jsx(ProjectPaymentDateCell,{datesByDeal,dealId:item.deal.id})
   ]},item.deal.id))})
  ]})}),
  !remaining&&n.jsx('p',{children:'По внесённым продажам компании непогашенных остатков нет.'})
 ]}),
 open==='late'&&n.jsx(OverdueSummary,{rows,projectId:project.id,companyOnly:true}),
 open==='resale'&&s.resales.length>0&&n.jsxs('section',{className:'project-finance-detail','aria-label':'Перепродажа · '+project.data.name,children:[
  n.jsx('p',{className:'project-finance-note',children:'Разница цен заключённых сделок.'}),
  n.jsx(ProjectResaleTable,{rows,items:s.resales,onSelect}),
  s.listedOnly>0&&n.jsx('p',{className:'project-finance-note',children:'Юнитов на перепродаже без внесённого договора: '+s.listedOnly+'.'})
 ]})]});
}

const overdueReasons=["Не указана","Нет средств у клиента","Задержка строительства","Спор по договору","Ожидается перевод","Другая причина"];
function overdueReason(notes){let m=String(notes||"").match(/^Причина неоплаты: (.*)$/m);return m&&overdueReasons.includes(m[1])?m[1]:"Не указана"}
function overdueComment(notes){return String(notes||"").match(/^Комментарий по неоплате: (.*)$/m)?.[1]||""}
const signedPaymentSchedulePrefixes=new Set([
 "signed-calendar","signed-contract","signed-schedule","signed-contract-plan",
 "contract-calendar","contract-schedule","signed-addendum","signed-stage","signed-payment-plan"
]);
function paymentDateEpoch(value){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(value||""))return NaN;
 const epoch=Date.parse(value+"T00:00:00Z");
 return Number.isFinite(epoch)&&new Date(epoch).toISOString().slice(0,10)===value?epoch:NaN;
}
function verifiedContractPaymentDue(rows,payment,deal){
 const data=payment.data;
 if(handoverPaymentArrangement(rows,payment))return "";
 const document=String(deal.data.contractDocument||"").trim();
 const basis=String(data.sourceKey||"").split(":",1)[0];
 const shortSignature=String(deal.data.signatureDate||"").trim().match(/^(\d{1,2})\.(\d{1,2})\.(\d{2})$/);
 const signedDate=saleSignatureDate(deal)||(shortSignature&&saleSignatureDate({data:{signatureDate:shortSignature[1]+"."+shortSignature[2]+".20"+shortSignature[3]}}));
 if(deal.data.sellerClient||(deal.data.saleType&&deal.data.saleType!=="Продажа компании")||!document||!signedDate||
  !signedPaymentSchedulePrefixes.has(basis)||data.rescheduledDate)return "";
 if(data.noticePeriodDays===30)return noticePaymentDue(data);
 if(data.rule==="Этап"){
  const stage=projectFinanceIndex(rows).records.get(data.stage);
  if(stage?.data.status!=="Завершён"||!Number.isFinite(paymentDateEpoch(stage.data.completedDate)))return "";
  return v(rows,payment);
 }
 return data.rule==="Дата"?data.dueDate:"";
}
function overduePayments(rows,today=portfolioBaliDate(),{verifiedOnly=false}={}){
 const {records,paymentsByDeal,receiptsByPayment}=projectFinanceIndex(rows);
 const paid=new Map(),out=[];
 const minimumDays=verifiedOnly?0:30;
 const day=paymentDateEpoch(today);
 for(const row of rows){
  if(row.kind==="receipt"&&row.data.status==="Подтверждено"&&["Деньги","Зачёт","Прощение долга"].includes(row.data.method||"Деньги")){
   paid.set(row.data.payment,(paid.get(row.data.payment)||0)+Math.round(budgetAmount(row)*100));
  }
 }
 for(const payment of rows){
  if(payment.kind!=="payment"||payment.data.purpose==="Штраф"||
   ["Перевложены в новый Green Village","К перевложению"].includes(payment.data.status))continue;
  const deal=records.get(payment.data.deal);
  const unit=records.get(deal?.data.unit);
  const project=records.get(unit?.data.project||records.get(unit?.data.block)?.data.project);
  if(!deal||!["Действует","Завершена"].includes(deal.data.status)||!project||
   ["2d7c3b2b-7721-4b5b-9a5c-71f09912dea8","f60f9646-1de1-42ad-abd9-376ce12f3c41"].includes(project.id)||
   /Старый Грин/i.test(project.data.name))continue;
  const due=verifiedOnly?verifiedContractPaymentDue(rows,payment,deal):v(rows,payment);
  const elapsed=(day-paymentDateEpoch(due))/86400000;
  const remaining=Math.max(0,Math.round(budgetAmount(payment)*100)-(paid.get(payment.id)||0));
  if(!(elapsed>minimumDays)||!remaining)continue;
  out.push({payment,deal,unit,project,client:records.get(deal.data.client),due,days:elapsed-minimumDays,remaining,
   reason:overdueReason(payment.data.notes),comment:overdueComment(payment.data.notes)});
 }
 const sums=new Map();
 for(const item of out)sums.set(item.deal.id,(sums.get(item.deal.id)||0)+item.remaining);
 const uncertain=new Set(),dealBalances=new Map();
 for(const [id,total] of sums){
  const payments=paymentsByDeal.get(id)||[];
  const receipts=payments.flatMap(payment=>receiptsByPayment.get(payment.id)||[]);
  const remaining=Math.round(aD([...payments,...receipts],records.get(id)).remaining*100);
  const allocated=verifiedOnly?payments.reduce((sum,payment)=>sum+(payment.data.purpose==="Штраф"?0:Math.max(0,Math.round(budgetAmount(payment)*100)-(paid.get(payment.id)||0))),0):remaining;
  if(total>remaining||allocated!==remaining)uncertain.add(id);
  else dealBalances.set(id,remaining);
 }
 const result=out.filter(item=>!uncertain.has(item.deal.id)).sort((a,b)=>a.due.localeCompare(b.due)||a.payment.id.localeCompare(b.payment.id));
 result.unresolved=uncertain.size;
 result.dealBalances=dealBalances;
 return result;
}
function overviewContractualOverdue(rows,data,today){
 const all=overduePayments(rows,today,{verifiedOnly:true});
 const audit=data.overviewContractualOverdueAudit;
 const ready=audit?.schemaVersion===1&&audit.planSourceSha256&&audit.planSourceSha256===data.planSourceSha256;
 const included=ready?all.filter(item=>{
  const balance=audit.byDeal?.[item.deal.id]?.balanceUSD;
  return Number.isFinite(balance)&&Math.round(balance*100)===all.dealBalances.get(item.deal.id);
 }):[];
 return {all,included,ready};
}

function OverdueRow({item}){const[edit,setEdit]=C.useState(false),[reason,setReason]=C.useState(item.reason),[comment,setComment]=C.useState(item.comment),[error,setError]=C.useState(''),[busy,setBusy]=C.useState(false);async function save(){setBusy(true);setError('');try{let notes=String(item.payment.data.notes||'').replace(/^Причина неоплаты: .*\n?/gm,'').replace(/^Комментарий по неоплате: .*\n?/gm,'').trim();notes+=(notes?'\n':'')+'Причина неоплаты: '+reason+'\nКомментарий по неоплате: '+comment.replace(/[\r\n]+/g,' ');if(notes.length>1500)throw Error('Комментарий слишком длинный: сократите текст.');let response=await H.St('/api/workspace',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind:'payment',id:item.payment.id,version:item.payment.version,data:{...item.payment.data,notes}})});let result=await response.json();if(!response.ok)throw Error(result.error||'Не удалось сохранить');window.location.reload()}catch(e){setError(e.message)}finally{setBusy(false)}}return n.jsxs('tr',{children:[n.jsx('td',{children:item.client?.data.name||'Клиент не указан'}),n.jsxs('td',{children:[item.project.data.name,' · ',projectFinanceUnitLabel(item.unit)]}),n.jsx('td',{children:item.payment.data.name}),n.jsx('td',{children:item.due.split('-').reverse().join('.')}),n.jsx('td',{children:item.days}),n.jsx('td',{className:'amount',children:g(item.remaining/100)}),n.jsx('td',{children:edit?n.jsx('select',{'aria-label':'Причина неоплаты',value:reason,onChange:e=>setReason(e.target.value),children:overdueReasons.map(r=>n.jsx('option',{value:r,children:r},r))}):item.reason}),n.jsxs('td',{children:[edit?n.jsx('textarea',{'aria-label':'Комментарий по неоплате',value:comment,onChange:e=>setComment(e.target.value),maxLength:600}):item.comment||'—',error&&n.jsx('p',{role:'alert',children:error}),n.jsx('button',{type:'button',className:'record-link',disabled:busy,onClick:()=>edit?save():setEdit(true),children:busy?'Сохранение…':edit?'Сохранить':'Указать причину'}),edit&&n.jsx('button',{type:'button',disabled:busy,onClick:()=>{setEdit(false);setReason(item.reason);setComment(item.comment)},children:'Отмена'})]})]})}
const sourceOverdueClasses={sourceDailyDateAndTypedOutstandingAligned:'По датам источника, остатки сопоставлены',awaitingConditionsOrApprovedDates:'Условия и отсрочки',awaitingReconciliation:'Требуется сверка',oldGreenVillageSeparate:'Старый Green Village'};
const sourceOverdueManualReasons=['Не указана','Нет средств у клиента','Задержка строительства','Спор по договору','Ожидается перевод','Другая причина'];
function sourceOverdueRecord(rows){return rows.filter(r=>r.kind==='sourceOverdue'&&r.data.schemaVersion===1&&Array.isArray(r.data.rows)).sort((a,b)=>String(b.data.asOfDate).localeCompare(String(a.data.asOfDate))||Number(b.version)-Number(a.version))[0]}
function financierOverdueSnapshot(rows){
 const ledger=financierLedger(rows),prior=sourceOverdueRecord(rows);
 if(!ledger){
  const {byDeal}=handoverArrangements(rows);
  if(!prior||!byDeal.size)return prior;
  const original=prior.data.rows||[];
  return {...prior,data:{...prior.data,rows:original.filter(row=>{
   const date=String(row.dueDate||row.invoiceDate||"");
   const label=String(row.projectUnit||"").match(/(?:^|\s)([a-z]\s*\d+|\d+)$/i)?.[1];
   return !date||!constructionSourceMatch({...row,unitLabel:row.unitLabel||label,project:row.project||String(row.projectUnit||"").slice(0,-(label||"").length).trim()},byDeal);
  })}};
 }
 const oldRows=new Map((prior?.data.rows||[]).map(row=>[row.key,row]));
 const source=ledger.source.url||sourceFinanceDefaultUrl;
 return {...prior,annotationRecord:prior,data:{...prior?.data,sourceDate:ledger.asOfDate,asOfDate:ledger.asOfDate,coveredThrough:ledger.asOfDate,
  rows:ledger.planRows.map(row=>{
   const previous=oldRows.get(row.overdueKey);
   return {...previous,...row,key:previous?.key||"financier-plan:"+row.sourceRow,invoiceDate:undefined,
    classification:row.isLegacy?"oldGreenVillageSeparate":previous?.classification&&previous.classification!=="invalidSourceDate"?previous.classification:"awaitingReconciliation",
    sourceUrl:source.split("&range=")[0]+"&range=A"+row.sourceRow+":U"+row.sourceRow};
  })}};
}
function portfolioBaliDate(){
 return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Makassar",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
}
function usePortfolioBaliDate(){
 const [day,setDay]=C.useState(portfolioBaliDate);
 C.useEffect(()=>{
  const timer=setInterval(()=>setDay(portfolioBaliDate()),60000);
  return ()=>clearInterval(timer);
 },[]);
 return day;
}
function constructionDateText(date){
 return /^\d{4}-\d{2}-\d{2}$/.test(date||"")?date.split("-").reverse().join("."):date||"—";
}
function sourceOverdueRowsOn(snapshot,day){
 const dayStart=Date.parse(day+"T00:00:00Z");
 return (snapshot?.data.rows||[]).flatMap(row=>{
  const origin=row.invoiceDate||row.dueDate;
  const start=Date.parse(origin+"T00:00:00Z");
  const age=(dayStart-start)/86400000;
  return !row.handoverAgreement&&/^\d{4}-\d{2}-\d{2}$/.test(origin||"")&&Number.isFinite(start)&&new Date(start).toISOString().slice(0,10)===origin&&age>30&&Number(row.amountUSD)>0&&row.classification!=="invalidSourceDate"?[{...row,daysPastDue:age}]:[];
 });
}
function sourceOverdueActive(row){
 if(typeof row.isLegacy==="boolean")return !row.isLegacy;
 const unit=String(row.projectUnit||"").trim();
 return row.classification!=="oldGreenVillageSeparate"&&!/^(?:green\s*village|грин\s*вилл|(?:грв|grv|gv|гв)(?:\s|$))/i.test(unit);
}
function sourceOverdueTotal(rows){return rows.reduce((s,r)=>s+Math.round(Number(r.amountUSD)*100),0)/100}
function sourceOverdueAnnotation(snapshot,key){return snapshot.data.annotations?.[key]||{reason:'Не указана',comment:''}}
function sourceOverdueEditPayload(snapshot,key,reason,comment){if(!snapshot.data.rows.some(r=>r.key===key))throw Error('Строка источника изменилась. Обновите страницу.');if(!sourceOverdueManualReasons.includes(reason))throw Error('Выберите причину из списка.');if(comment.length>1000)throw Error('Комментарий должен быть не длиннее 1000 символов.');return{kind:'sourceOverdue',id:snapshot.id,version:snapshot.version,data:{...snapshot.data,annotations:{...(snapshot.data.annotations||{}),[key]:{reason,comment:comment.trim()}}}}}
function SourceOverdueEvidence({row}){return n.jsxs('details',{children:[n.jsx('summary',{children:'Исходные пометки и источник'}),n.jsxs('div',{className:'source-finance-context',children:[row.sourceComment&&n.jsxs('p',{children:['Лист1, примечание: ',row.sourceComment]}),...(row.originalDZComments||[]).map((c,i)=>n.jsxs('div',{children:[n.jsx('a',{href:c.url,target:'_blank',rel:'noopener noreferrer',children:c.tab+' · строка '+c.row}),...Object.entries(c.exactQuotes||{}).filter(([,v])=>String(v||'').trim()).map(([k,v])=>n.jsxs('p',{style:{whiteSpace:'pre-wrap'},children:[({status:'Статус',additionalStatus:'Дополнительный статус',rescheduledDate:'Дата переноса в комментарии',accountComment:'Комментарий аккаунта',AGComment:'Комментарий АГ',novemberExpectation:'Ожидание ноября'}[k]||k)+': ',String(v)]},k))]},i)),row.commentMatchStatus==='ambiguousHold'&&n.jsx('p',{children:'Комментарий не привязан однозначно. Причина требует сверки.'}),n.jsx('a',{href:row.sourceUrl,target:'_blank',rel:'noopener noreferrer',children:'Открыть строку финансового источника ↗'})]})]})}
function SourceOverdueLine({row,snapshot}){const initial=sourceOverdueAnnotation(snapshot,row.key),[edit,setEdit]=C.useState(false),[reason,setReason]=C.useState(initial.reason),[comment,setComment]=C.useState(initial.comment),[error,setError]=C.useState(''),[busy,setBusy]=C.useState(false);async function save(){setBusy(true);setError('');try{const payload=sourceOverdueEditPayload(snapshot.annotationRecord||snapshot,row.key,reason,comment);const response=await H.St('/api/workspace',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)}),result=await response.json();if(!response.ok)throw Error(response.status===409?'Данные изменились. Обновите страницу и повторите запись комментария.':result.error||'Не удалось сохранить комментарий.');window.location.reload()}catch(e){setError(e.message)}finally{setBusy(false)}}return n.jsxs('tr',{children:[n.jsx('td',{children:row.client}),n.jsx('td',{children:row.projectUnit}),n.jsxs('td',{children:[row.dueDate.split('-').reverse().join('.'),n.jsx('small',{style:{display:'block'},children:'На дату расчёта: '+row.daysPastDue+' дн.'})]}),n.jsx('td',{className:'amount',children:g(row.amountUSD)+' USD'}),n.jsx('td',{children:sourceOverdueClasses[row.classification]||'Требуется сверка'}),n.jsx('td',{children:n.jsx(SourceOverdueEvidence,{row})}),n.jsxs('td',{children:[edit?n.jsxs('div',{children:[n.jsx('select',{'aria-label':'Причина неоплаты',value:reason,onChange:e=>setReason(e.target.value),children:sourceOverdueManualReasons.map(r=>n.jsx('option',{value:r,children:r},r))}),n.jsx('textarea',{'aria-label':'Комментарий по неоплате',value:comment,maxLength:1000,onChange:e=>setComment(e.target.value)}),n.jsx('small',{children:'Исходные пометки сохраняются отдельно.'})]}):n.jsxs('div',{children:[n.jsx('strong',{children:initial.reason}),n.jsx('p',{style:{whiteSpace:'pre-wrap'},children:initial.comment||'—'})]}),error&&n.jsx('p',{role:'alert',children:error}),(!snapshot.annotationRecord||snapshot.annotationRecord.data.rows.some(item=>item.key===row.key))&&n.jsx('button',{type:'button',className:'record-link',disabled:busy,onClick:()=>edit?save():setEdit(true),children:busy?'Сохранение…':edit?'Сохранить':'Указать причину'}),edit&&n.jsx('button',{type:'button',disabled:busy,onClick:()=>{setEdit(false);setReason(initial.reason);setComment(initial.comment);setError('')},children:'Отмена'})]})]})}
function sharedAgreementStagePayments(rows,records){
 const byStage=new Map(),seen=new Set();
 for(const agreement of wholeHotelAgreementRows(rows)){
  const {project,block,signatureState,schedule}=agreement.data;
  if(!project||signatureState!=="Подписан")continue;
  for(const point of schedule){
   if(point?.rule!=="Этап"||!point.key||!point.stageId)continue;
   const stage=records.get(point.stageId);
   if(stage?.kind!=="stage"||stage.data.number!==point.stageNumber)continue;
   if((stage.data.project||records.get(stage.data.block)?.data.project)!==project)continue;
   if(stage.data.block&&stage.data.block!==block)continue;
   const nominal=Math.round(Number(point.amount)*100),key=agreement.id+":"+point.key;
   if(!Number.isSafeInteger(nominal)||nominal<=0||seen.has(key))continue;
   const remaining=Math.round(point.verifiedRemainingUSD*100);
   const verified=Number.isFinite(point.verifiedRemainingUSD)&&Number.isSafeInteger(remaining)&&remaining>=0&&remaining<=nominal;
   seen.add(key);
   if(!byStage.has(stage.id))byStage.set(stage.id,[]);
   byStage.get(stage.id).push({key,agreement,point,cents:verified?remaining:nominal,verified});
  }
 }
 return byStage;
}
function StagePaymentRow({stage,current,payments,sharedPayments,records,onSelect}){
 const data=stage.data;
 const complete=data.status==="Завершён";
 const status=complete?"Выполнен":current?"Текущий этап":data.status==="Не начат"?"Не начат":"Статус уточняется";
 const period=data.plannedPeriodText||(data.plannedDate?constructionDateText(data.plannedDate):data.month?w(data.month):"—");
 const total=payments.reduce((sum,item)=>sum+(item.additionalCondition?0:item.remainder),0);
 const conditional=payments.reduce((sum,item)=>sum+(item.additionalCondition?item.remainder:0),0);
 const sharedTotal=sharedPayments.reduce((sum,item)=>sum+item.cents,0);
 const sharedVerified=sharedPayments.length>0&&sharedPayments.every(item=>item.verified);
 const header=[
  n.jsx("span",{className:"stage-payment-number",children:"Этап "+data.number},"number"),
  n.jsx("strong",{className:"stage-payment-title",children:data.name},"title"),
  n.jsxs("span",{className:"stage-payment-dates",children:[
   n.jsx("span",{children:"План: "+(period==="—"?"срок не указан":period)}),
   complete&&n.jsx("span",{children:data.completedDate?"Выполнен "+constructionDateText(data.completedDate):"Дата выполнения не указана"})
  ]},"dates"),
  n.jsx("span",{className:"stage-payment-status stage-payment-status-"+(complete?"done":current?"current":"default"),children:status},"status"),
  n.jsxs("span",{className:"stage-payment-balance",children:[
   (payments.length>0||!sharedPayments.length)&&n.jsxs(n.Fragment,{children:[
    n.jsx("small",{children:payments.length?(complete?"Остаток после выполнения":"К получению при выполнении"):"По договорам"}),
    n.jsx("strong",{children:payments.length?g(total/100)+" USD":"Уточняется"})
   ]}),
   conditional>0&&n.jsx("small",{children:g(conditional/100)+" USD с дополнительным условием"}),
   sharedPayments.length>0&&n.jsxs(n.Fragment,{children:[
    n.jsx("small",{children:sharedVerified?"К получению по общему договору":"Сумма по общему договору · остаток сверяется"}),
    n.jsx("strong",{children:g(sharedTotal/100)+" USD"})
   ]})
  ]},"total")
 ];
 return payments.length||sharedPayments.length?n.jsxs("details",{className:"stage-payment-item",children:[
  n.jsx("summary",{className:"stage-payment-line",children:header}),
  n.jsx("div",{className:"stage-payment-deals",children:[...payments.map(({payment,deal,unit,remainder,forecast})=>n.jsxs("button",{
   type:"button",className:"related",onClick:()=>onSelect(deal),children:[
    n.jsxs("span",{children:[projectFinanceUnitLabel(unit)+" · "+projectFinancePerson(records,deal.data.client),n.jsx("small",{children:deal.data.name}),
     forecast?n.jsx("small",{children:forecast.details+" · Сверено "+constructionDateText(forecast.asOf)}):
      n.jsx("small",{children:"План по договору: "+(String(payment.data.notes||"").match(/Договорный план:\s*([^;\n]+)/)?.[1].trim()||"срок не указан")})
    ]}),
    n.jsx("b",{children:g(remainder/100)+" USD"})
   ]
  },forecast?.id||payment.id)),...sharedPayments.map(({key,agreement,point,cents})=>n.jsxs("div",{
   className:"related",children:[
    n.jsxs("span",{children:["Общий договор · "+projectFinancePerson(records,agreement.data.client),
     agreement.data.contractNumber&&n.jsx("small",{children:agreement.data.contractNumber}),
     point.terms&&n.jsx("small",{children:point.terms})
    ]}),
    n.jsx("b",{children:g(cents/100)+" USD"})
   ]
  },key))]})
 ]}):n.jsx("div",{className:"stage-payment-line",children:header});
}
function FinanceStageComparison({review,projectId,groups,sharedVerified}){
 if(!review)return null;
 const entries=review.projects?.find(([id])=>id===projectId)?.[1]||[];
 if(!entries.length)return n.jsx("p",{className:"stage-finance-empty",children:sharedVerified?"Взносы по общему договору сверены с Финансистом.":"В сверенном «Лист1» этапных строк по проекту нет."});
 const count=entries.reduce((sum,entry)=>sum+entry[1],0);
 const total=entries.reduce((sum,entry)=>sum+entry[2],0);
 const sourceUrl="https://docs.google.com/spreadsheets/d/"+review.sourceFileId+"/edit#gid=0";
 const constructionNumbers=new Set(groups.flatMap(group=>group.stages.map(stage=>Number(stage.data.number))));
 return n.jsxs("details",{className:"stage-payment-financier",children:[
  n.jsxs("summary",{children:[
   n.jsx("strong",{children:"План в Финансисте"}),
   n.jsx("span",{children:russianCount(count,"строка","строки","строк")+" · "+g(total/100)+" USD"})
  ]}),
  n.jsx("p",{className:"source-finance-context",children:"Сверка от "+constructionDateText(String(review.sourceAtBali).slice(0,10))+". Даты ниже относятся к платежам в «Лист1». Номер этапа из таблицы нужно сверить с договором; эти суммы показываются отдельно."}),
  n.jsx("div",{className:"source-finance-table-scroll",children:n.jsxs("table",{className:"source-finance-table",children:[
   n.jsx("thead",{children:n.jsx("tr",{children:["Этап в Финансисте","Даты платежей","Строки","Сумма, USD","Пример"].map(label=>n.jsx("th",{scope:"col",children:label},label))})}),
   n.jsx("tbody",{children:entries.map(([number,count,cents,first,last,row])=>n.jsxs("tr",{children:[
    n.jsxs("td",{children:[number===null?"Номер не указан":"№ "+number,number!==null&&constructionNumbers.size>0&&!constructionNumbers.has(number)&&n.jsx("small",{className:"stage-finance-review-flag",children:"Номер отсутствует в графике стройки"})]}),
    n.jsx("td",{children:first===last?constructionDateText(first):constructionDateText(first)+" – "+constructionDateText(last)}),
    n.jsx("td",{children:count}),n.jsx("td",{children:g(cents/100)}),
    n.jsx("td",{children:n.jsx("a",{className:"record-link",href:sourceUrl+"&range=A"+row+":U"+row,target:"_blank",rel:"noopener noreferrer",children:"Строка "+row+" ↗"})})
   ]},String(number)))})
  ]})})
 ]});
}
const pandawaDreamVillage = {
 id:"4d143a0e-8105-4a16-8b81-ee96160daf72",
 projectId:"5fec5f9b-f483-4e82-8c2b-4c01cdd45a3d",
 name:"Pandawa Dream Village"
};
function pandawaDreamBlockLabel(project,block){
 const villageAliases=["Новые виллы","Виллы · 2 спальни"];
 return project==="Pandawa Dream"&&villageAliases.includes(block)?pandawaDreamVillage.name:block;
}
const paymentPlanMonths = [
 "Январь","Февраль","Март","Апрель","Май","Июнь",
 "Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"
];
const paymentPlanQuarters = ["I квартал","II квартал","III квартал","IV квартал"];
const paymentPlanProjects = [
 ["Pandawa Dream","Блок A"],
 ["Pandawa Dream","Блок B"],
 ["Pandawa Dream","Блок C"],
 ["Pandawa Dream","Блоки D и E"],
 ["Pandawa Dream",pandawaDreamVillage.name],
 ["Ubud Dream","Апартаменты"],
 ["Ubud Dream","Виллы"],
 ["Melasti Arcade"],
 ["Pandawa Hills","Апартаменты"],
 ["Pandawa Hills","Виллы"],
 ["XO Nusa Dua","Апартаменты"],
 ["Другие проекты"]
];
const paymentPlanColumns = ["Месяц","Итог","График","Привязка к этапу"];
const paymentPlanDetailColumns = [
 "Дата платежа","Проект","Юнит","Сумма в валюте учёта",
 "Контрагент","Исходная дата платежа","Аккаунт","Комментарий"
];
const paymentPlanMoney = new Intl.NumberFormat("ru-RU",{maximumFractionDigits:2});
const paymentPlanProjectKey = ([project,block])=>JSON.stringify([project,pandawaDreamBlockLabel(project,block)||""]);
const paymentPlanStageLabels = new Map([
 [paymentPlanProjectKey(["Pandawa Dream","Блок A"]),new Map([["7","Этап 7 · ключи · PBG"]])],
 [paymentPlanProjectKey(["Ubud Dream","Апартаменты"]),new Map([["6","Этап 6 · ключи"]])]
]);
const paymentPlanSplitStages = new Map([
 [paymentPlanProjectKey(["Pandawa Dream","Блок A"]),"3"],
 [paymentPlanProjectKey(["Melasti Arcade"]),"3"]
]);
const sumPlanCents = rows=>rows.reduce((total,row)=>total+row.cents,0);
const paymentPlanAmount = cents=>paymentPlanMoney.format(cents/100);
function paymentPlanStagePeriod(entry){
 if(/^\d{4}-(?:0[1-9]|1[0-2])$/.test(entry.month||""))return entry.month;
 return /^\d{4}-Q[1-4]$/.test(entry.period||"")?entry.period:"";
}
function paymentPlanStageNumber(stage){
 return /^(?:этап\s+)?(\d+)$/i.exec(String(stage||"").trim())?.[1]||"";
}
function paymentPlanStageColumnKey(projectKey,stage=""){
 return JSON.stringify([projectKey,stage]);
}
function paymentPlanStageColumns(entries){
 const known=new Set(paymentPlanProjects.map(paymentPlanProjectKey));
 const extra=new Map();
 for(const entry of entries){
  const pair=[entry.project,entry.block],projectKey=paymentPlanProjectKey(pair);
  if(!known.has(projectKey))extra.set(projectKey,pair);
 }
 const projects=extra.size?paymentPlanProjects.slice(0,-1).concat([...extra.values()].sort((a,b)=>paymentPlanProjectKey(a).localeCompare(paymentPlanProjectKey(b),"ru"))):paymentPlanProjects;
 return projects.flatMap(pair=>{
  const projectKey=paymentPlanProjectKey(pair),[project,block]=pair;
  const split=paymentPlanSplitStages.get(projectKey);
  const columns=[{key:paymentPlanStageColumnKey(projectKey),project,block,projectKey}];
  if(split)columns.push({key:paymentPlanStageColumnKey(projectKey,split),project,block,projectKey,label:"Этап "+split,stage:split});
  return columns;
 });
}
function paymentPlanStageCell(entries,quarterOnly,inlineLabel){
 const estimated=entries.some(entry=>entry.forecast&&entry.sourceQuarter!=="2026-Q4");
 const keysCents=sumPlanCents(entries.filter(entry=>entry.handover));
 return entries.length?n.jsxs("div",{className:inlineLabel?"payment-plan-stage-cell payment-plan-inline-stage":"payment-plan-stage-cell",children:[
  inlineLabel?n.jsx("small",{className:"payment-plan-inline-label",children:inlineLabel}):null,
  n.jsx("strong",{children:paymentPlanAmount(sumPlanCents(entries))}),
  keysCents?n.jsx("small",{children:"Ключи "+paymentPlanAmount(keysCents)}):null,
  estimated&&!quarterOnly?n.jsx("small",{title:"Ожидаемый месяц, событие ещё не подтверждено",children:"Прогноз"}):null
 ]}):null;
}
function paymentPlanInlineStageCell(entries,stageLabels,quarterOnly){
 if(!entries.length)return null;
 const groups=new Map();
 for(const entry of entries){
  const stage=paymentPlanStageNumber(entry.stage)||String(entry.stage||"").trim();
  if(!groups.has(stage))groups.set(stage,[]);
  groups.get(stage).push(entry);
 }
 return n.jsx("div",{className:"payment-plan-inline-stages",children:
  [...groups].sort(([a],[b])=>a.localeCompare(b,"ru",{numeric:true})).map(([stage,rows])=>{
   const label=stageLabels?.get(stage)||(paymentPlanStageNumber(stage)?"Этап "+stage:stage||"Этап уточняется");
   return n.jsx(C.Fragment,{children:paymentPlanStageCell(rows,quarterOnly,label)},stage);
  })
 });
}
function PaymentPlanPeriodRow({label,schedule,stage,stageColumns,onOpen,year,available,stageReviewPending,annual=false,quarterOnly=false}){
 const groups=new Map();
 for(const entry of stage){
  const projectKey=paymentPlanProjectKey([entry.project,entry.block]);
  const number=paymentPlanStageNumber(entry.stage);
  const split=paymentPlanSplitStages.get(projectKey)===number;
  const key=paymentPlanStageColumnKey(projectKey,split?number:"");
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(entry);
 }
 const calendarCents=sumPlanCents(schedule),stageCents=sumPlanCents(stage);
 const format=cents=>available?paymentPlanAmount(cents):"—";
 const forecast=stage.filter(entry=>entry.forecast);
 return n.jsxs("tr",{className:quarterOnly?"payment-plan-quarter":undefined,children:[
  n.jsxs("th",{scope:"row",children:[label,quarterOnly?n.jsx("small",{children:"Месяц уточняется"}):null]}),
  n.jsx("td",{children:format(calendarCents+stageCents)}),
  n.jsx("td",{children:schedule.length?n.jsx("button",{
   type:"button",className:"payment-plan-amount-link",
   "aria-haspopup":"dialog","aria-label":"Открыть график: "+label+(annual?" ":" · ")+year+", "+format(calendarCents)+" USD",
   onClick:()=>onOpen({label,year,schedule}),children:format(calendarCents)
  }):quarterOnly?"—":format(0)}),
  n.jsx("td",{children:forecast.length&&!annual&&!quarterOnly?n.jsxs("div",{className:"payment-plan-stage-cell",children:[
   n.jsx("strong",{children:format(stageCents)}),
   n.jsx("small",{title:forecast.every(entry=>entry.sourceQuarter==="2026-Q4")?"Перенос с незавершённых этапов IV квартала 2026":"Часть платежей показана на ожидаемый месяц",children:"Прогноз"})
  ]}):stageReviewPending&&!stage.length?"—":format(stageCents)}),
  ...stageColumns.map(({key,stage,projectKey})=>{
   const entries=groups.get(key)||[];
   const cell=annual&&entries.length?paymentPlanAmount(sumPlanCents(entries)):
    stage?paymentPlanStageCell(entries,quarterOnly):paymentPlanInlineStageCell(entries,paymentPlanStageLabels.get(projectKey),quarterOnly);
   return n.jsx("td",{children:cell},key);
  })
 ]});
}
function PaymentPlanYear({year,schedule,stage,stageColumns,onOpen,available,stageReviewPending}){
 const titleId="payment-plan-year-"+year;
 const row=(key,label,calendarRows,stageRows,options)=>n.jsx(PaymentPlanPeriodRow,{
  label,year,available,stageReviewPending,onOpen,stageColumns,schedule:calendarRows,stage:stageRows,...options
 },key);
 const months=(quarter)=>paymentPlanMonths.slice(quarter*3,quarter*3+3).map((label,index)=>{
  const key=year+"-"+String(quarter*3+index+1).padStart(2,"0");
  return row(key,label,schedule.filter(entry=>entry.date.startsWith(key)),stage.filter(entry=>paymentPlanStagePeriod(entry)===key));
 });
 const quarterRows=(label,index)=>{
  const rows=months(index),key=year+"-Q"+(index+1);
  const stageRows=stage.filter(entry=>paymentPlanStagePeriod(entry)===key);
  if(stageRows.length)rows.push(row(key,label,[],stageRows,{quarterOnly:true}));
  return rows;
 };
 return n.jsxs("details",{className:"panel stage-payment-project payment-plan-year",open:year===2027,children:[
  n.jsxs("summary",{children:[
   n.jsx("span",{className:"stage-project-disclosure","aria-hidden":true,children:n.jsx(ep.A,{size:20})}),
   n.jsx("strong",{id:titleId,children:year+" год"}),
   n.jsx("span",{className:"payment-plan-currency",children:"USD"})
  ]}),
  n.jsx("div",{className:"payment-plan-scroll",role:"region","aria-labelledby":titleId,tabIndex:0,children:
   n.jsxs("table",{className:"payment-plan-table",style:{"--payment-plan-project-count":stageColumns.length},children:[
    n.jsxs("colgroup",{children:[
     ...paymentPlanColumns.map(label=>n.jsx("col",{},label)),
     ...stageColumns.map(({key})=>n.jsx("col",{},key))
    ]}),
    n.jsx("thead",{children:n.jsx("tr",{children:[
     ...paymentPlanColumns.map(label=>n.jsx("th",{scope:"col",children:label},label)),
     ...stageColumns.map(({key,project,block,label})=>{
      const village=block===pandawaDreamVillage.name;
      const title=village?block:project;
      const subtitle=[village?null:block,label].filter(Boolean).join(" · ");
      return n.jsxs("th",{
       scope:"col","aria-label":[title,subtitle].filter(Boolean).join(" · "),children:[
        n.jsx("span",{children:title}),
        subtitle?n.jsx("small",{children:subtitle}):null
       ]
      },key);
     })
    ]})}),
    n.jsx("tbody",{children:paymentPlanQuarters.flatMap(quarterRows)}),
    n.jsx("tfoot",{children:row("total","Итог за год",schedule,stage,{annual:true})})
   ]})
  })
 ]});
}
function paymentPlanProjectLabel(row,rows){
 if(row.project!=="XO Nusa Dua")return row.project;
 const {byId,byKind}=portfolioSnapshotIndex(rows);
 const unitNumber=String(row.unit||"").match(/^(?:Вилла\s+|Villa\s+)?(\d+)$/i)?.[1];
 const partyName=value=>String(value||"").normalize("NFKC").trim().toLowerCase().replace(/\bsergey\b/g,"sergei").replace(/\s+/g," ");
 const counterparty=partyName(row.counterparty);
 if(!unitNumber||!counterparty)return row.project;
 const matches=(byKind.get("deal")||[]).filter(deal=>{
  if(deal.data.status!=="Действует"||partyName(byId.get(deal.data.client)?.data.name)!==counterparty)return false;
  const unit=byId.get(deal.data.unit),block=byId.get(unit?.data.block),project=byId.get(unit?.data.project||block?.data.project);
  return project?.data.sourceProjectName===row.project&&String(unit?.data.name||"").match(/^(?:Вилла\s+|Villa\s+)?(\d+)$/i)?.[1]===unitNumber;
 });
 if(matches.length!==1)return row.project;
 const unit=byId.get(matches[0].data.unit),block=byId.get(unit.data.block);
 return block?.data.name==="Виллы · Coastal Village"?"Coastal Village · виллы XO Nusa Dua":row.project;
}

function PaymentPlanDetails({selection,calendar,rows,canEdit,onSaved,onClose}){
 const dialog=C.useRef(null);
 const [draft,setDraft]=C.useState(null);
 const [saving,setSaving]=C.useState(false);
 const [error,setError]=C.useState("");
 C.useEffect(()=>{
  const element=dialog.current;
  element.showModal();
  return ()=>{if(element.open)element.close()};
 },[]);
 async function save(event){
  event.preventDefault();
  if(saving||!draft)return;
  setSaving(true);
  setError("");
  try{
   const comment=draft.comment.trim();
   const {data,error}=await H.wx().rpc("portfolio_expected_payment_comment",{
    p_id:calendar.id,p_version:calendar.version,p_key:draft.key,p_comment:comment
   });
   if(error){
    if(error.code==="40001")throw Error("Комментарий уже изменился. Обновите данные и повторите.");
    throw Error("Комментарий не сохранился. Повторите попытку.");
   }
   if(data?.id!==calendar.id||![calendar.version,calendar.version+1].includes(data.version)||data.comment!==comment)throw Error("Не удалось подтвердить сохранение. Обновите данные.");
   onSaved({id:calendar.id,version:data.version,key:draft.key,comment});
   setDraft(null);
  }catch(cause){setError(cause.message)}
  finally{setSaving(false)}
 }
 const commentFor=row=>calendar.data.annotations?.[row.key]??row.sourceComment??"";
 return n.jsxs("dialog",{ref:dialog,className:"payment-plan-details","aria-labelledby":"payment-plan-detail-title",onClose,children:[
  n.jsxs("header",{className:"payment-plan-details-header",children:[
   n.jsxs("div",{children:[
    n.jsx("h2",{id:"payment-plan-detail-title",children:selection.label+" · "+selection.year}),
    n.jsxs("p",{children:[paymentPlanAmount(sumPlanCents(selection.schedule))+" USD"," · ",russianCount(selection.schedule.length,"платёж","платежа","платежей")]})
   ]}),
   n.jsx("button",{type:"button",autoFocus:true,className:"payment-plan-details-close","aria-label":"Закрыть расшифровку",onClick:()=>dialog.current.close(),children:"×"})
  ]}),
  n.jsx("div",{className:"payment-plan-detail-scroll",role:"region","aria-label":"Строки графика",tabIndex:0,children:
   n.jsxs("table",{className:"payment-plan-detail-table",children:[
    n.jsx("thead",{children:n.jsx("tr",{children:paymentPlanDetailColumns.map(label=>n.jsx("th",{scope:"col",title:label==="Аккаунт"?"Пользователь в «Финансисте»":undefined,children:label},label))})}),
    n.jsx("tbody",{children:selection.schedule.map(row=>n.jsxs("tr",{children:[
     n.jsx("td",{className:"plan-nowrap",children:constructionDateText(row.date)}),
     n.jsx("td",{children:paymentPlanProjectLabel(row,rows)}),
     n.jsx("td",{children:row.unit||"—"}),
     n.jsx("td",{className:"plan-nowrap plan-detail-money",children:paymentPlanAmount(row.cents)}),
     n.jsx("td",{children:row.counterparty||"—"}),
     n.jsx("td",{className:"plan-nowrap",children:row.originalDate?constructionDateText(row.originalDate):"—"}),
     n.jsx("td",{children:row.account||"—"}),
     n.jsx("td",{children:draft?.key===row.key?n.jsxs("form",{className:"payment-plan-comment",onSubmit:save,children:[
      n.jsx("textarea",{value:draft.comment,maxLength:1000,rows:2,autoFocus:true,"aria-label":"Комментарий к платежу",onChange:event=>setDraft({...draft,comment:event.target.value})}),
      n.jsxs("div",{children:[
       n.jsx("button",{className:"payment-plan-amount-link",disabled:saving,type:"submit",children:saving?"Сохраняется…":"Сохранить"}),
       n.jsx("button",{className:"payment-plan-amount-link",disabled:saving,type:"button",onClick:()=>{setDraft(null);setError("")},children:"Отмена"})
      ]}),
      error?n.jsx("small",{role:"alert",children:error}):null
     ]}):canEdit?n.jsx("button",{type:"button",className:"payment-plan-comment-link",disabled:saving,onClick:()=>{setDraft({key:row.key,comment:commentFor(row)});setError("")},children:commentFor(row)||"Добавить"}):commentFor(row)||"—"})
    ]},row.key))})
   ]})
  })
 ]});
}
const pendingPaymentColumns = [
 ["date","Дата платежа","date"],["project","Проект"],["unit","Юнит"],
 ["counterparty","Контрагент"],["cents","Сумма в валюте учёта","amount"],
 ["originalDate","Исходная дата платежа","date"],["account","Аккаунт"],["status","Статус"],
 ["additionalStatus","Доп. статус"],["transferDate","Перенос на дату","date"],
 ["accountNote","Комментарий аккаунта"],["kateNote","Комментарий Кати"]
];
const pendingRefundColumns = [
 ["project","Проект"],["unit","Юнит"],["priceCents","Цена","amount"],
 ["totalCents","Всего к возврату","amount"],["remainingCents","Осталось вернуть","amount"],
 ["returnedCents","Возвращено","amount"],["period","Условия возврата"]
];
function PendingClientTable({name,items,columns}){
 if(!items.length)return null;
 return n.jsx("div",{className:"payment-plan-pending-scroll",role:"region","aria-label":name,tabIndex:0,children:
  n.jsxs("table",{className:"payment-plan-detail-table payment-plan-pending-table",children:[
   n.jsx("thead",{children:n.jsx("tr",{children:columns.map(([key,label])=>n.jsx("th",{scope:"col",children:label},key))})}),
   n.jsx("tbody",{children:items.map((item,index)=>n.jsx("tr",{children:columns.map(([key,,kind])=>{
    const value=item[key];
    const display=kind==="amount"&&Number.isSafeInteger(value)?paymentPlanAmount(value):
     kind==="date"&&value?constructionDateText(value):value||"—";
    return n.jsx("td",{className:kind==="amount"?"plan-nowrap plan-detail-money":kind==="date"?"plan-nowrap":undefined,children:display},key);
   })},item.sourceRow||index))})
  ]})
 });
}
function PendingClientRow({client,isRefund}){
 const items=isRefund?client.items:client.payments;
 const total=isRefund?items.reduce((sum,item)=>sum+(item.remainingCents||0),0):client.cents;
 const projects=isRefund?Array.from(new Set(items.map(item=>item.project).filter(Boolean))).join(", "):client.project;
 const paymentsTotal=isRefund?null:sumPlanCents(items.filter(item=>Number.isSafeInteger(item.cents)));
 return n.jsxs("details",{className:"payment-plan-pending-client",children:[
  n.jsxs("summary",{children:[
   n.jsx("span",{className:"pending-client-disclosure","aria-hidden":true,children:n.jsx(ep.A,{size:15})}),
   n.jsxs("span",{className:"payment-plan-pending-name",children:[
    n.jsx("strong",{children:client.name}),
    projects?n.jsx("small",{children:projects}):null
   ]}),
   n.jsxs("span",{className:"payment-plan-pending-amount",children:[
    n.jsx("strong",{children:Number.isSafeInteger(total)?paymentPlanAmount(total)+" USD":"—"}),
    isRefund?n.jsx("small",{children:"Осталось вернуть"}):null
   ]})
  ]}),
  n.jsxs("div",{className:"payment-plan-pending-client-body",children:[
   !isRefund&&client.note?n.jsx("p",{children:client.note}):null,
   !isRefund&&items.length&&paymentsTotal!==total?n.jsx("p",{children:"По строкам детализации "+paymentPlanAmount(paymentsTotal)+" USD"}):null,
   n.jsx(PendingClientTable,{name:client.name,items,columns:isRefund?pendingRefundColumns:pendingPaymentColumns})
  ]})
 ]});
}
function PendingClientGroup({title,items,isRefund,id}){
 const total=isRefund?items.reduce((sum,client)=>sum+client.items.reduce((subtotal,item)=>subtotal+(item.remainingCents||0),0),0):
  items.reduce((sum,client)=>sum+(client.cents||0),0);
 return n.jsxs("section",{className:"payment-plan-pending-group","aria-labelledby":id,children:[
  n.jsxs("header",{children:[
   n.jsx("h3",{id,children:title}),
   n.jsx("strong",{children:paymentPlanAmount(total)+" USD"+(isRefund?" к возврату":"")})
  ]}),
  n.jsx("div",{children:items.map(client=>n.jsx(PendingClientRow,{client,isRefund},client.name))})
 ]});
}
function PaymentPlanPending({data}){
 const [open,setOpen]=C.useState(false);
 return n.jsxs("details",{className:"panel stage-payment-project payment-plan-year payment-plan-pending",onToggle:event=>setOpen(event.currentTarget.open),children:[
  n.jsxs("summary",{children:[
   n.jsx("span",{className:"stage-project-disclosure","aria-hidden":true,children:n.jsx(ep.A,{size:20})}),
   n.jsx("strong",{children:"Проблемные клиенты"}),
   n.jsx("span",{className:"payment-plan-currency",children:"USD"})
  ]}),
  open?n.jsxs("div",{className:"payment-plan-pending-body",children:[
   n.jsx(PendingClientGroup,{id:"pending-problems",title:"Проблемные платежи",items:data.problems}),
   n.jsx(PendingClientGroup,{id:"pending-refunds",title:"Возвраты",items:data.refunds,isRefund:true})
  ]}):null
 ]});
}

function PaymentPlan(props){
 const [reviewOpen,setReviewOpen]=C.useState(false);
 const [selection,setSelection]=C.useState(null);
 const calendar=props.rows.find(row=>row.kind==="expectedPaymentCalendar"&&row.data.schemaVersion===1&&Array.isArray(row.data.schedule));
 const {byDeal}=handoverArrangements(props.rows);
 const inCalendar=row=>!constructionSourceMatch(row,byDeal);
 const schedule=(calendar?.data.schedule||[]).filter(inCalendar);
 const stage=(calendar?.data.stage||[]).filter(inCalendar);
 const deferred=(financierLedger(props.rows)?.planRows||[]).filter(row=>row.handoverAgreement?.when==="constructionComplete");
 const stageColumns=paymentPlanStageColumns(stage);
 return n.jsxs("section",{className:"payment-plan",children:[
  calendar?.data.stageReviewPending?n.jsx("p",{className:"payment-plan-coverage",children:"В итог включены подтверждённые этапные платежи. Сверка остальных продолжается."}):null,
  n.jsxs("div",{className:"stage-payment-project-list",children:[
   ...[2027,2028].map(year=>n.jsx(PaymentPlanYear,{
    year,schedule:schedule.filter(row=>row.date.startsWith(String(year)+"-")),
    stage:stage.filter(row=>paymentPlanStagePeriod(row).startsWith(String(year)+"-")),
    stageColumns,onOpen:setSelection,available:!!calendar,stageReviewPending:!!calendar?.data.stageReviewPending
   },year)),
   deferred.length>0&&n.jsxs("details",{className:"panel stage-payment-review payment-plan-review",children:[
    n.jsx("summary",{children:n.jsx("strong",{children:constructionPaymentLabel+" · "+csMoney(sourceOverdueTotal(deferred))})}),
    n.jsx(FinancierLedgerTable,{rows:deferred,metric:"plan",ledger:financierLedger(props.rows)})
   ]}),
   calendar?.data.pendingClients?n.jsx(PaymentPlanPending,{data:calendar.data.pendingClients},"pending-clients"):null
  ]}),
  selection&&calendar?n.jsx(PaymentPlanDetails,{
   selection,calendar,rows:props.rows,canEdit:props.canEdit,onSaved:props.onCalendarCommentSaved,onClose:()=>setSelection(null)
  }):null,
  n.jsxs("details",{className:"panel stage-payment-review payment-plan-review",
   onToggle:event=>setReviewOpen(event.currentTarget.open),children:[
    n.jsx("summary",{children:n.jsx("strong",{children:"Сверка платежей"})}),
    reviewOpen&&n.jsx(StagePaymentsPilot,props)
   ]})
 ]});
}

function StagePaymentsPilot({rows,onSelect,constructionForProject,getProjectStatus}){
 const today=usePortfolioBaliDate();
 const snapshot=financierOverdueSnapshot(rows);
 const sourceSummary=rows.find(row=>row.kind==="sourceSummary"&&row.data.sourceFileId==="1XSnB7VtrumKS61s52-DxRcJwsaYTYHPA1_j2LqE_5Bk"&&row.data.sourceTab==="Лист1")?.data;
 const stageFinanceReview=sourceSummary?.stageFinanceReview;
 const evidence=sourceSummary?.stageContractForecast;
 const verified=evidence?.schemaVersion===1&&Array.isArray(evidence.entries)?evidence:null;
 const financier=stageFinanceReview?.schemaVersion===1&&stageFinanceReview.sourceFileId==="1XSnB7VtrumKS61s52-DxRcJwsaYTYHPA1_j2LqE_5Bk"&&Array.isArray(stageFinanceReview.projects)?stageFinanceReview:null;
 const {records,receiptsByPayment}=projectFinanceIndex(rows);
 const sharedByStage=sharedAgreementStagePayments(rows,records);
 const linked=new Map();
 const paymentRemainder=payment=>{
  const paid=(receiptsByPayment.get(payment.id)||[])
   .filter(receipt=>receipt.data.status==="Подтверждено"&&["Деньги","Зачёт","Прощение долга"].includes(receipt.data.method||"Деньги"))
   .reduce((sum,receipt)=>sum+Math.round(budgetAmount(receipt)*100),0);
  return Math.max(0,Math.round(budgetAmount(payment)*100)-paid);
 };
 for(const payment of rows){
  if(payment.kind!=="payment"||payment.data.rule!=="Этап"||!payment.data.stage||payment.data.purpose==="Штраф"||["К перевложению","Перевложены в новый Green Village"].includes(payment.data.status))continue;
  if(handoverPaymentArrangement(rows,payment))continue;
  const stage=records.get(payment.data.stage),deal=records.get(payment.data.deal);
  if(stage?.kind!=="stage"||deal?.kind!=="deal"||deal.data.status!=="Действует"||deal.data.saleType==="Перепродажа инвестора")continue;
  const unit=records.get(deal.data.unit),stageBlock=records.get(stage.data.block),unitBlock=records.get(unit?.data.block);
  const stageProject=stage.data.project||stageBlock?.data.project,unitProject=unit?.data.project||unitBlock?.data.project;
  if(!stageProject||stageProject!==unitProject||(stage.data.block&&stage.data.block!==unit?.data.block))continue;
  const remainder=paymentRemainder(payment);
  if(!linked.has(stage.id))linked.set(stage.id,[]);
  linked.get(stage.id).push({payment,deal,unit,remainder});
 }
 const ids=new Set();
 for(const entry of verified?.entries||[]){
  if(!entry.id||ids.has(entry.id)||!Number.isSafeInteger(entry.cents)||entry.cents<0)continue;
  ids.add(entry.id);
  const stage=records.get(entry.stageId),deal=records.get(entry.dealId);
  if(stage?.kind!=="stage"||deal?.kind!=="deal"||deal.data.status!=="Действует"||deal.data.saleType==="Перепродажа инвестора")continue;
  const unit=records.get(deal.data.unit);
  const stageProject=stage.data.project||records.get(stage.data.block)?.data.project;
  const unitProject=unit?.data.project||records.get(unit?.data.block)?.data.project;
  if(!stageProject||stageProject!==unitProject||(stage.data.block&&stage.data.block!==unit?.data.block))continue;
  if(!linked.has(stage.id))linked.set(stage.id,[]);
  const items=linked.get(stage.id),sameDeal=items.filter(item=>item.deal.id===deal.id&&!item.forecast);
  const payment=entry.paymentId?records.get(entry.paymentId):null;
  if(entry.paymentId&&(payment?.kind!=="payment"||payment.data.deal!==deal.id||["К перевложению","Перевложены в новый Green Village"].includes(payment.data.status)))continue;
  if(sameDeal.length)continue;
  const remainder=payment?Math.min(entry.cents,paymentRemainder(payment)):entry.cents;
  items.push({payment,deal,unit,remainder,additionalCondition:entry.additionalCondition,forecast:{...entry,asOf:verified.asOf}});
 }
 const projectStatuses=rows.filter(project=>project.kind==="project"&&project.data.catalogExcluded!=="Да"&&project.data.recordType!=="Исторический")
  .map(project=>({project,status:getProjectStatus(project)}));
 const built=projectStatuses.filter(({status})=>status.tone==="built");
 const builtIds=new Set(built.map(({project})=>project.id));
 const nameKey=value=>String(value||"").trim().toLowerCase().replace(/[\s·–—-]+/g," ");
 const builtNames=built.flatMap(({project})=>[project.data.name,project.data.sourceProjectName]).map(nameKey).filter(Boolean);
 const belongsToCurrentConstruction=row=>{
  const projects=(row.typedUnitIds||[]).map(id=>{
   const unit=records.get(id);
   return unit?.data.project||records.get(unit?.data.block)?.data.project;
  }).filter(Boolean);
  if(projects.length)return projects.some(id=>!builtIds.has(id));
  const unitName=nameKey(row.projectUnit);
  return !builtNames.some(name=>unitName===name||unitName.startsWith(name+" "));
 };
 const sourceRows=sourceOverdueRowsOn(snapshot,today).filter(sourceOverdueActive).filter(belongsToCurrentConstruction);
 const projects=projectStatuses.filter(({status})=>status.tone!=="built")
  .map(({project,status})=>{
   const groups=constructionForProject(project);
   const stages=groups.flatMap(group=>group.stages);
   const entries=stages.flatMap(stage=>linked.get(stage.id)||[]);
   const balance=entries.reduce((sum,item)=>sum+(item.additionalCondition?0:item.remainder),0);
   const sharedItems=[...new Set(stages.map(stage=>stage.id))].flatMap(id=>sharedByStage.get(id)||[]);
   const sharedTotal=sharedItems.reduce((sum,item)=>sum+item.cents,0);
   const sharedVerified=sharedItems.length>0&&sharedItems.every(item=>item.verified);
   return {project,status,groups,balance,sharedTotal,sharedVerified,hasShared:sharedItems.length>0,hasLinks:entries.length>0};
  })
  .sort((a,b)=>a.project.data.name.localeCompare(b.project.data.name,"ru"));
 const waiting=sourceRows.filter(row=>row.classification==="awaitingConditionsOrApprovedDates");
 const review=sourceRows.filter(row=>row.classification==="awaitingReconciliation");
 const sourceList=(title,items,warning)=>n.jsxs("details",{className:"panel stage-payment-review"+(warning?" attention":""),children:[
  n.jsxs("summary",{children:[n.jsx("strong",{children:title}),n.jsx("span",{children:g(sourceOverdueTotal(items))+" USD · "+russianCount(items.length,"строка","строки","строк")})]}),
  n.jsx("p",{className:"source-finance-context",children:warning?"Проверьте договор и график для этих строк Финансиста.":"Проверьте, выполнено ли условие оплаты или закончилась ли согласованная отсрочка."}),
  n.jsx("div",{className:"source-finance-table-scroll",children:n.jsxs("table",{className:"source-finance-table",children:[
   n.jsx("thead",{children:n.jsx("tr",{children:["Проект / юнит","Клиент","Срок в Финансисте","Остаток, USD","Источник"].map(label=>n.jsx("th",{scope:"col",children:label},label))})}),
   n.jsx("tbody",{children:items.map(row=>n.jsxs("tr",{children:[
    n.jsx("td",{children:row.projectUnit}),n.jsx("td",{children:row.client||row.clientName||row.counterparty||"—"}),
    n.jsx("td",{children:constructionDateText(row.dueDate)}),n.jsx("td",{children:g(row.amountUSD)}),
    n.jsx("td",{children:n.jsx("a",{className:"record-link",href:row.sourceUrl,target:"_blank",rel:"noopener noreferrer",children:"Лист1 · строка "+row.sourceRow+" ↗"})})
   ]},row.key))})
  ]})})
 ]});
 return n.jsxs("section",{className:"stage-payments-pilot",children:[
  n.jsxs("div",{className:"stage-payments-intro",children:[
   n.jsx("h2",{children:"Проекты и этапы"}),
   n.jsx("p",{className:"source-finance-context",children:"В каждом этапе показан остаток платежей, связанных с ним по договорам. Раскройте этап, чтобы увидеть клиентов и суммы."}),
   n.jsx("a",{className:"record-link",href:"https://docs.google.com/spreadsheets/d/1XSnB7VtrumKS61s52-DxRcJwsaYTYHPA1_j2LqE_5Bk/edit#gid=0",target:"_blank",rel:"noopener noreferrer",children:"Финансист · Лист1 ↗"})
  ]}),
  projects.length?n.jsx("div",{className:"stage-payment-project-list",children:projects.map(({project,status,groups,balance,sharedTotal,sharedVerified,hasShared,hasLinks})=>n.jsxs("details",{className:"panel stage-payment-project",children:[
   n.jsxs("summary",{children:[
    n.jsx("span",{className:"stage-project-disclosure","aria-hidden":true,children:n.jsx(ep.A,{size:20})}),
    n.jsxs("span",{className:"stage-payment-project-name",children:[n.jsx("strong",{children:project.data.name}),n.jsx("small",{children:status.label})]}),
    n.jsxs("span",{className:"stage-payment-project-total",children:[
     hasLinks&&n.jsxs(n.Fragment,{children:[n.jsx("strong",{children:g(balance/100)+" USD"}),n.jsx("small",{children:"К получению по этапам"})]}),
     hasShared&&n.jsxs(n.Fragment,{children:[n.jsx("strong",{children:g(sharedTotal/100)+" USD"}),n.jsx("small",{children:sharedVerified?"К получению по общему договору":"Сумма по общему договору · остаток сверяется"})]}),
     !hasLinks&&!hasShared&&n.jsx("small",{children:"Договорные привязки уточняются"})
    ]})
   ]}),
   n.jsxs("div",{className:"stage-payment-project-groups",children:[
    n.jsx(FinanceStageComparison,{review:financier,projectId:project.id,groups,sharedVerified}),
    (verified?.unsettled||[]).filter(item=>item.projectId===project.id).map(item=>n.jsxs("p",{className:"stage-finance-review-flag",children:[
     n.jsx("strong",{children:(item.label||"Требуется уточнить этап")+" · "+g(item.cents/100)+" USD. "}),item.details
    ]},item.id)),
    ...(groups.length?groups.map(group=>n.jsxs("section",{className:"stage-payment-block",children:[
    n.jsx("h3",{children:group.label}),
    ...group.stages.map(stage=>n.jsx(StagePaymentRow,{stage,current:group.current.includes(stage),payments:linked.get(stage.id)||[],sharedPayments:sharedByStage.get(stage.id)||[],records,onSelect},stage.id))
   ]},group.id)):[n.jsx("p",{children:"График этапов пока не внесён."},"no-schedule")])
   ]})
  ]},project.id))}):n.jsx("p",{children:"В каталоге пока нет проектов."}),
  n.jsx("h2",{className:"stage-payment-source-heading",children:"Строки Финансиста для проверки"}),
  sourceList("Этапы и отсрочки из Финансиста",waiting,false),
  sourceList("Нужно сверить договор или график",review,true),
  snapshot&&n.jsx(SourceOverdueSummary,{snapshot,inStagePayments:true,sourceRowFilter:belongsToCurrentConstruction})
 ]});
}
function SourceOverdueSummary({snapshot,inStagePayments=false,sourceRowFilter}){const[open,setOpen]=C.useState(false),[partition,setPartition]=C.useState('active'),[manual,setManual]=C.useState('Все причины'),[original,setOriginal]=C.useState('Все исходные статусы');const day=usePortfolioBaliDate(),active=sourceOverdueRowsOn(snapshot,day).filter(row=>sourceOverdueActive(row)&&(!sourceRowFilter||sourceRowFilter(row))),all=snapshot.annotationRecord?active:active.filter(row=>row.classification==='sourceDailyDateAndTypedOutstandingAligned'),coveredThrough=snapshot.data.coveredThrough||snapshot.data.asOfDate,rawStatuses=[...new Set(all.flatMap(r=>(r.originalDZComments||[]).flatMap(c=>[c.exactQuotes?.status,c.exactQuotes?.additionalStatus])).map(x=>String(x||'').trim()).filter(Boolean))].sort();const visible=all.filter(r=>partition==='active'||r.classification===partition).filter(r=>manual==='Все причины'||sourceOverdueAnnotation(snapshot,r.key).reason===manual).filter(r=>original==='Все исходные статусы'||(r.originalDZComments||[]).some(c=>[c.exactQuotes?.status,c.exactQuotes?.additionalStatus].some(x=>String(x||'').trim()===original)));function choose(k){setPartition(k);setOpen(true)}const details=open?n.jsxs('div',{children:[n.jsx('div',{style:{display:'flex',flexWrap:'wrap',gap:10,margin:'14px 0'},children:[n.jsx('select',{'aria-label':'Раздел сверки',value:partition,onChange:e=>setPartition(e.target.value),children:[n.jsx('option',{value:'active',children:'Платежи с проверенным графиком'},'active')]}),n.jsx('select',{'aria-label':'Причина, указанная вручную',value:manual,onChange:e=>setManual(e.target.value),children:['Все причины',...sourceOverdueManualReasons].map(k=>n.jsx('option',{value:k,children:k},k))}),n.jsx('select',{'aria-label':'Исходный статус ДЗ',value:original,onChange:e=>setOriginal(e.target.value),children:['Все исходные статусы',...rawStatuses].map(k=>n.jsx('option',{value:k,children:k},k))})]}),n.jsx('p',{children:'Показано: '+visible.length+' · '+g(sourceOverdueTotal(visible))+' USD'}),n.jsx('div',{className:'source-finance-table-scroll',children:n.jsxs('table',{className:'source-finance-table',children:[n.jsx('thead',{children:n.jsx('tr',{children:['Клиент','Проект / юнит','Плановая дата','Неоплачено','Проверка','Исходные пометки','Причина и комментарий'].map(x=>n.jsx('th',{children:x},x))})}),n.jsx('tbody',{children:visible.map(r=>n.jsx(SourceOverdueLine,{row:r,snapshot},snapshot.version+':'+r.key))})]})}),!visible.length&&n.jsx('p',{children:'По выбранным условиям строк нет.'})]}):null;
if(inStagePayments)return n.jsxs("details",{
 className:"panel stage-payment-review attention",open,onToggle:event=>setOpen(event.currentTarget.open),children:[
  n.jsxs("summary",{children:[
   n.jsx("strong",{children:"Платежи с проверенным графиком"}),
   n.jsx("span",{children:g(sourceOverdueTotal(all))+" USD · "+russianCount(all.length,"строка","строки","строк")})
  ]}),
  details
 ]
});
return n.jsxs('section',{className:'panel source-overdue-card',children:[n.jsxs('div',{className:'source-finance-header',children:[n.jsx('h3',{children:'Плановые поступления свыше 30 дней'}),n.jsx('button',{type:'button',className:'record-link',onClick:()=>setOpen(!open),children:open?'Свернуть список':'Все строки и причины'})]}),n.jsxs('p',{className:'source-finance-context',children:['Расчёт на ',snapshot.data.asOfDate.split('-').reverse().join('.'),' · финансовый источник от ',snapshot.data.sourceDate.split('-').reverse().join('.'),'. Ниже суммы с проверенным договором и графиком.',day>coveredThrough?' Более свежие строки появятся после сверки Финансиста.':'']}),n.jsx('div',{className:'source-overdue-metrics',children:[['sourceDailyDateAndTypedOutstandingAligned','Платежи с проверенным графиком']].map(([key,label])=>{const list=all.filter(r=>r.classification===key);return n.jsxs('button',{type:'button',className:'source-finance-cell',onClick:()=>choose(key),children:[n.jsx('span',{children:label}),n.jsx('strong',{style:{display:'block'},children:g(sourceOverdueTotal(list))+' USD'}),n.jsx('small',{children:russianCount(list.length,'строка','строки','строк')})]},key)})}),n.jsx('p',{className:'source-finance-context',children:'Строки с особыми условиями и расхождениями доступны в разделе «Сверка платежей» на вкладке «Ожидаемые платежи 2027 (демо-версия)».'}),details]})}
function OverdueSummary(props){const snapshot=financierOverdueSnapshot(props.rows);return snapshot&&!props.projectId&&!props.companyOnly?n.jsx(SourceOverdueSummary,{snapshot}):n.jsx(RegisteredOverdueSummary,props)}

function RegisteredOverdueSummary({rows,projectId,companyOnly=false}){const[open,setOpen]=C.useState(false),[filter,setFilter]=C.useState('Все причины');const all=overduePayments(rows),items=all.filter(x=>(!projectId||x.project.id===projectId)&&(!companyOnly||x.deal.data.saleType==="Продажа компании"));items.unresolved=all.unresolved;const visible=items.filter(x=>filter==='Все причины'||x.reason===filter),total=items.reduce((s,x)=>s+x.remaining,0);return n.jsxs('section',{className:'source-finance-summary panel',children:[n.jsxs('button',{type:'button',className:'source-finance-metric',onClick:()=>setOpen(!open),'aria-expanded':open,children:[n.jsx('span',{children:'Просроченная задолженность'}),n.jsxs('strong',{children:[g(total/100),' USD']}),n.jsx('small',{children:'Более 30 дней после срока оплаты · по внесённым платежам'})]}),n.jsx('p',{className:'source-finance-context',children:'Просрочка по внесённым в программу платежам; к ожидаемым поступлениям повторно не прибавляется. Старый Green Village исключён. Платежи без точной даты и этапы без подтверждённого завершения в расчёт не входят. Сверка последних поступлений продолжается.'}),items.unresolved>0&&n.jsx('p',{className:'source-finance-context',children:'Требуют сверки распределения оплат: '+items.unresolved+' договоров. Их спорные платежи не включены в сумму.'}),open&&n.jsxs('div',{children:[n.jsxs('label',{children:['Причина неоплаты ',n.jsx('select',{value:filter,onChange:e=>setFilter(e.target.value),children:['Все причины',...overdueReasons].map(r=>n.jsx('option',{value:r,children:r},r))})]}),n.jsx('p',{children:'Показано: '+visible.length+' · '+g(visible.reduce((s,x)=>s+x.remaining,0)/100)+' USD'}),n.jsx('div',{className:'source-finance-table-scroll',children:n.jsxs('table',{className:'source-finance-table',children:[n.jsx('thead',{children:n.jsx('tr',{children:['Клиент','Проект / юнит','Платёж','Срок оплаты','Дней просрочки после 30 дней','Неоплачено, USD','Причина неоплаты','Комментарий'].map(t=>n.jsx('th',{children:t},t))})}),n.jsx('tbody',{children:visible.map(item=>n.jsx(OverdueRow,{item},item.payment.id))})]})}),!visible.length&&n.jsx('p',{children:'По выбранному фильтру просроченных платежей нет.'})]})]})}

function hasSourceFinanceSummary(rows){return Boolean(sourceFinanceSummaryRecord(rows))}
function formatSourceFinanceDate(value){return String(value||"").split("-").reverse().join(".")}
function sourceFinanceCheckedDate(data){
 const dates=[data.sourceDate,data.actualSourceDate,data.planSourceDate,data.cashTransitAudit?.checkedOn,data.financierOpenBalances?.asOfDate];
 return dates.filter(value=>typeof value==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(value)).sort().pop()||"";
}
function sourceCashStartCaption(value){
 if(typeof value!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(value))return "За всё время";
 const date=new Date(value+"T00:00:00Z");
 if(!Number.isFinite(date.getTime()))return "За всё время";
 return "С "+date.toLocaleDateString("ru-RU",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).replace(/\s*г\.$/," года");
}
function SourceFinanceOverdueDetails({snapshot,payments,today,onClose,contractualReview}){
 const displayDate=value=>value?constructionDateText(value):"—";
 const columns=["Клиент","Проект и юнит","Дата по плану","Остаток, USD","Вид платежа","Статус сверки","Подробности"];
 const ordered=[...payments].sort((a,b)=>(a.invoiceDate||a.dueDate).localeCompare(b.invoiceDate||b.dueDate)||a.sourceRow-b.sourceRow);
 return n.jsxs("div",{id:"source-finance-details",className:"source-finance-details",children:[
  n.jsxs("div",{className:"source-finance-detail-heading",children:[
   n.jsx("h3",{children:"Просроченная задолженность от клиентов"}),
   n.jsx("button",{type:"button",className:"record-link",onClick:onClose,children:"Скрыть ×"})
  ]}),
  !snapshot?n.jsx("p",{className:"source-finance-context",children:"Данные о просроченных платежах пока не загружены."}):n.jsxs(n.Fragment,{children:[
   n.jsxs("p",{className:"source-finance-context source-finance-overdue-meta",children:[
    "На "+displayDate(today)+" · "+russianCount(payments.length,"платёж","платежа","платежей"),
    snapshot.data.sourceDate&&" · Финансист от "+displayDate(snapshot.data.sourceDate),
    today>(snapshot.data.coveredThrough||snapshot.data.asOfDate)?" · Ожидается свежая сверка":null
   ]}),
   !payments.length?n.jsx("p",{className:"source-finance-context",children:"На эту дату в расчёте нет просроченных платежей."}):
   n.jsx("div",{className:"source-finance-table-scroll source-finance-overdue-scroll",tabIndex:0,role:"region","aria-label":"Список просроченных платежей",children:n.jsxs("table",{className:"source-finance-table source-finance-overdue-table",children:[
    n.jsx("thead",{children:n.jsx("tr",{children:columns.map(title=>n.jsx("th",{scope:"col",children:title},title))})}),
    n.jsx("tbody",{children:ordered.map(row=>{
     const calculationDate=row.invoiceDate||row.dueDate;
     const annotation=sourceOverdueAnnotation(snapshot,row.key);
     return n.jsxs("tr",{children:[
      n.jsx("td",{children:row.client||"—"}),
      n.jsx("td",{children:row.projectUnit||row.projectGroup||"—"}),
      n.jsxs("td",{children:[
       n.jsx("time",{dateTime:row.dueDate||calculationDate,children:displayDate(row.dueDate||calculationDate)}),
       row.invoiceDate&&row.dueDate&&row.invoiceDate!==row.dueDate&&n.jsx("small",{children:"Инвойс "+displayDate(row.invoiceDate)})
      ]}),
      n.jsx("td",{className:"amount",children:g(Number(row.amountUSD))}),
      n.jsx("td",{children:row.stage?"Этап "+row.stage:row.scheduleType||row.article||"—"}),
      n.jsx("td",{children:sourceOverdueClasses[row.classification]||"Требуется сверка"}),
      n.jsxs("td",{children:[
       row.originalDateT&&row.originalDateT!==row.dueDate&&n.jsx("small",{children:"Исходная дата "+displayDate(row.originalDateT)}),
       row.verifiedContractDueDate&&row.verifiedContractDueDate!==row.dueDate&&n.jsx("small",{children:"По договору "+displayDate(row.verifiedContractDueDate)}),
       annotation.reason!=="Не указана"&&n.jsx("small",{children:annotation.reason}),
       annotation.comment&&n.jsx("small",{children:annotation.comment}),
       n.jsx(SourceOverdueEvidence,{row})
      ]})
     ]},row.key);
    })}),
    n.jsx("tfoot",{children:n.jsxs("tr",{children:[
     n.jsx("th",{scope:"row",colSpan:3,children:"Итого"}),
     n.jsx("td",{className:"amount",children:g(sourceOverdueTotal(payments))}),
     n.jsx("td",{colSpan:3})
    ]})})
   ]})})
  ]}),
  n.jsxs("details",{className:"project-finance-basis",children:[
   n.jsx("summary",{className:"source-finance-calculation-toggle",children:"Просрочка по сверенным договорным срокам"}),
   n.jsx(OverviewContractualOverdueDetails,{review:contractualReview,today})
  ]})
 ]});
}


function OverviewContractualOverdueDetails({review,today}){
 const [olderOnly,setOlderOnly]=C.useState(false);
 const [allVerified,setAllVerified]=C.useState(false);
 const showAll=allVerified||!review.ready;
 const payments=(showAll?review.all:review.included).filter(item=>!olderOnly||item.days>30);
 const extra=review.all.length>review.included.length;
 const columns=["Клиент","Проект и юнит","Договорный срок","Дней просрочки","К оплате, USD"];
 const sum=payments.reduce((value,item)=>value+item.remaining,0)/100;
 return n.jsxs("div",{className:"overview-contractual-overdue",children:[
  n.jsxs("p",{className:"source-finance-context source-finance-overdue-meta",children:[
   "На "+constructionDateText(today)+" · "+russianCount(payments.length,"платёж","платежа","платежей"),
   showAll?" · По подтверждённым договорным срокам":" · Подтверждённая часть остатка в Финансисте"
  ]}),
  n.jsxs("div",{className:"overview-overdue-controls",children:[
   n.jsxs("label",{children:[n.jsx("input",{type:"checkbox",checked:olderOnly,onChange:event=>setOlderOnly(event.target.checked)}),"Более 30 дней"]}),
   extra&&review.ready&&n.jsxs("label",{children:[n.jsx("input",{type:"checkbox",checked:allVerified,onChange:event=>setAllVerified(event.target.checked)}),"Показать все сверенные договоры"]})
  ]}),
  showAll&&extra&&n.jsx("p",{className:"source-finance-context",children:"У части подтверждённых договорных сумм остаток в Финансисте ещё сверяется."}),
  payments.length?n.jsx("div",{className:"source-finance-table-scroll source-finance-overdue-scroll",tabIndex:0,role:"region","aria-label":"Список просроченных платежей",children:n.jsxs("table",{className:"source-finance-table source-finance-overdue-table",children:[
   n.jsx("thead",{children:n.jsx("tr",{children:columns.map(title=>n.jsx("th",{scope:"col",children:title},title))})}),
   n.jsx("tbody",{children:payments.map(item=>n.jsxs("tr",{children:[
    n.jsx("td",{children:item.client?.data.name||"Клиент не указан"}),
    n.jsxs("td",{children:[portfolioProjectDisplayName(item.project)," · ",projectFinanceUnitLabel(item.unit),item.payment.data.name&&n.jsx("small",{children:item.payment.data.name})]}),
    n.jsx("td",{children:n.jsx("time",{dateTime:item.due,children:constructionDateText(item.due)})}),
    n.jsx("td",{children:item.days}),
    n.jsx("td",{className:"amount",children:g(item.remaining/100)})
   ]},item.payment.id))}),
   n.jsx("tfoot",{children:n.jsxs("tr",{children:[n.jsx("th",{scope:"row",colSpan:4,children:"Итого"}),n.jsx("td",{className:"amount",children:g(sum)})]})})
  ]})}):n.jsx("p",{className:"source-finance-context",children:"По этому фильтру сверенных просроченных платежей нет."})
 ]});
}

function sourceFinanceSummaryRecord(rows){
 return rows.find(row=>row.kind==="sourceSummary"&&row.data.sourceFileId==="1XSnB7VtrumKS61s52-DxRcJwsaYTYHPA1_j2LqE_5Bk"&&row.data.sourceTab==="Лист1");
}

function OverviewMonthlyReceipts({rows}){
 const today=usePortfolioBaliDate();
 const month=today.slice(0,7);
 const monthLabel=new Intl.DateTimeFormat("ru-RU",{month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(`${month}-01T00:00:00Z`)).replace(/\s*г\.$/,"");
 const snapshot=sourceFinanceSummaryRecord(rows)?.data.monthlyClientReceipts?.[month];
 const plan=Number.isFinite(snapshot?.planUSD)?snapshot.planUSD:null;
 const received=Number.isFinite(snapshot?.receivedUSD)?snapshot.receivedUSD:null;
 const remaining=plan===null||received===null?null:Math.max(0,Math.round((plan-received)*100)/100);
 const progress=plan>0&&received!==null?Math.max(0,received/plan*100):null;
 const progressLabel=progress===null?"":new Intl.NumberFormat("ru-RU",{maximumFractionDigits:1}).format(progress)+"%";
 const factThrough=snapshot?.lastReceiptDate;
 const money=amount=>amount===null?"—":g(amount);
 return n.jsxs("section",{className:"panel overview-monthly-receipts","aria-labelledby":"overview-monthly-title",children:[
  n.jsxs("div",{className:"overview-monthly-heading",children:[
   n.jsxs("div",{children:[n.jsx("h2",{id:"overview-monthly-title",children:"Поступления от клиентов"}),n.jsx("p",{className:"overview-monthly-period",children:"Текущий месяц · "+monthLabel})]}),
   n.jsx("span",{className:"overview-monthly-currency",children:"USD"})
  ]}),
  n.jsx("dl",{className:"overview-monthly-values",children:[["План на месяц",plan],["Поступило",received],["Осталось получить",remaining]].map(([label,amount])=>
   n.jsxs("div",{children:[n.jsx("dt",{children:label}),n.jsx("dd",{children:money(amount)})]},label))}),
  progress!==null&&n.jsxs("div",{className:"overview-monthly-progress",children:[
   n.jsxs("div",{className:"overview-monthly-progress-label",children:[n.jsx("span",{children:"Выполнение плана"}),n.jsx("strong",{children:progressLabel})]}),
   n.jsx("progress",{max:100,value:Math.min(progress,100),"aria-label":"Выполнение плана","aria-valuetext":progressLabel})
  ]}),
  n.jsx("p",{className:"overview-monthly-note",children:factThrough?[
   "Поступления учтены по ",n.jsx("time",{dateTime:factThrough,children:constructionDateText(factThrough)})
  ]:plan===null||received===null?"Ожидается сверка за текущий месяц":"За этот месяц пока нет очередных платежей"})
 ]});
}

function overviewAnnualPaymentTotals(plan,schedule,today){
 const year=2027;
 if(plan?.year!==year||!Array.isArray(plan.lines)||Number(today.slice(0,4))>year)return null;
 const amounts=stageTrackerScheduleAmounts(plan,schedule);
 if(!amounts)return null;
 const first=Number(today.slice(0,4))===year?Number(today.slice(5,7))-1:0;
 const points=plan.lines.flatMap(line=>line.points||[]).filter(point=>
  Number.isInteger(point.month)&&point.month>=first+1&&point.month<=12&&Number.isFinite(point.amount));
 const scheduled=amounts.slice(first).reduce((sum,value)=>sum+Math.round(value*100),0);
 const byStages=points.reduce((sum,point)=>sum+Math.round(point.amount*100),0);
 return {first,scheduled:scheduled/100,byStages:byStages/100,total:(scheduled+byStages)/100};
}

function OverviewAnnualPayments({rows}){
 const today=usePortfolioBaliDate();
 const calendar=rows.find(row=>row.kind==="expectedPaymentCalendar"&&row.data?.stageTracker2027)?.data;
 const totals=overviewAnnualPaymentTotals(calendar?.stageTracker2027,calendar?.stageTrackerSchedule2027,today);
 const dateFormat=new Intl.DateTimeFormat("ru-RU",{month:"long",timeZone:"UTC"});
 const first=totals&&dateFormat.format(new Date(Date.UTC(2027,totals.first,1)));
 const period=totals?(totals.first===11?"Декабрь 2027":first.charAt(0).toUpperCase()+first.slice(1)+" – декабрь 2027"):"";
 return n.jsxs("section",{className:"panel overview-monthly-receipts overview-annual-payments","aria-labelledby":"overview-annual-title",children:[
  n.jsxs("div",{className:"overview-monthly-heading",children:[
   n.jsxs("div",{children:[n.jsx("h2",{id:"overview-annual-title",children:"Ожидаемые платежи 2027"}),period&&n.jsx("p",{className:"overview-monthly-period",children:period})]}),
   n.jsx("span",{className:"overview-monthly-currency",children:"USD"})
  ]}),
  totals?n.jsx("dl",{className:"overview-monthly-values",children:[
   ["Платежи по графику",totals.scheduled],["Привязки к этапам",totals.byStages],["Итого",totals.total]
  ].map(([label,amount])=>n.jsxs("div",{children:[n.jsx("dt",{children:label}),n.jsx("dd",{children:g(amount)})]},label))}):
   n.jsx("p",{className:"overview-monthly-note",children:today>="2028-01-01"?"Плановый период завершён.":"План ожидается."}),
  totals&&handoverArrangements(rows).byDeal.size>0&&n.jsx("p",{className:"overview-monthly-note",children:"Платежи без календарной даты показаны отдельно в ожидаемых платежах."}),
  totals&&n.jsx("a",{className:"overview-plan-link",href:"#stage-tracker",children:"Подробнее в этапах строительства →"})
 ]});
}

const legacyGreenVillageLabel="Старый Green Village";
function portfolioProjectDisplayName(project){
 const name=project.data.name;
 if(name==="Новый Green Village")return "Green Village (Small)";
 if(name==="Старый Грин Вилладж")return legacyGreenVillageLabel;
 return name;
}

function verifiedProjectFinanceParts(data,item){
 const split=data.projectFinanceBreakdowns?.[item.project];
 if(!split||!Array.isArray(split.parts)||!split.parts.length||!data.actualSourceSha256||!data.planSourceSha256||split.actualSourceSha256!==data.actualSourceSha256||split.planSourceSha256!==data.planSourceSha256)return [];
 const fieldSum=field=>split.parts.reduce((sum,part)=>sum+Math.round(part[field]*100),0);
 return fieldSum("cashUSD")===Math.round(item.cash*100)&&fieldSum("expectedUSD")===Math.round(item.expected*100)?split.parts:[];
}

function activeFinancierProjectNames(rows){
 return new Map((portfolioSnapshotIndex(rows).byKind.get("project")||[]).filter(project=>
  project.data.recordType!=="Исторический"&&project.data.catalogExcluded!=="Да"&&
  (project.data.sourceProjectName||project.data.name)!=="Green Village"
 ).map(project=>[project.data.sourceProjectName||project.data.name,portfolioProjectDisplayName(project)]));
}

function sourceFinanceProjectRows(rows,data,detail){
 const sourceNames=activeFinancierProjectNames(rows);
 const ledger=financierLedger(rows);
 if(ledger&&(detail==="cash"||detail==="expected")){
  const today=portfolioBaliDate();
  const result=[];
  for(const [project,label] of sourceNames){
   const entry=ledger.projects.get(project);
   if(!entry){result.push({project,label,note:"Строки Финансиста отсутствуют"});continue;}
   const line=(items,name,part)=>({project:part?project+":"+name:project,label:name,cash:sourceOverdueTotal(items.cash),
    expected:sourceOverdueTotal(items.plan),problem:sourceOverdueTotal(financierMetricRows(items,"overdue",today))});
   const parts=[...new Set([...entry.cash,...entry.plan].map(row=>row.projectPart).filter(Boolean))].sort();
   const completeSplit=parts.length>1&&[...entry.cash,...entry.plan].every(row=>parts.includes(row.projectPart));
   if(completeSplit){
    for(const part of parts)result.push(line({cash:entry.cash.filter(row=>row.projectPart===part),plan:entry.plan.filter(row=>row.projectPart===part)},part,true));
   }else result.push(line(entry,label,false));
  }
  if(detail==="cash"){
   for(const [project,entry] of ledger.projects){
    if(sourceNames.has(project)||project==="Не указан в источнике"||!entry.cash.length)continue;
    result.push({project,label:project==="Green Village"?legacyGreenVillageLabel:project,cash:sourceOverdueTotal(entry.cash)});
   }
   if(ledger.unassigned.length)result.push({project:"unassigned",label:"Без привязки к проекту",cash:sourceOverdueTotal(ledger.unassigned)});
  }
  return result;
 }
 const totals=Array.isArray(data.projectTotals)?data.projectTotals:[];
 const result=totals.filter(item=>detail==="cash"?item.cash!==0:item.expected!==0&&!item.isLegacy).flatMap(item=>{
  const parent={...item,expected:item.isLegacy?null:item.expected,problem:item.isLegacy?null:item.problem,label:item.isLegacy&&item.project==="Green Village"?legacyGreenVillageLabel:sourceNames.get(item.project)||item.project};
  return [parent,...verifiedProjectFinanceParts(data,item).map((part,index)=>({
   project:item.project+":"+index,label:part.label,cash:part.cashUSD,expected:part.expectedUSD,problem:item.problem===0?0:null,part:true,
   note:detail==="cash"&&part.redistributedCashUSD>0?`${g(part.directCashUSD)} USD напрямую · ${g(part.redistributedCashUSD)} USD ранее учтённых поступлений, отнесённых к проекту`:""
  }))];
 });
 if(detail==="cash"||detail==="expected"){
  const covered=new Set(totals.filter(item=>!item.isLegacy).map(item=>item.project));
  for(const [project,label] of sourceNames)if(!covered.has(project))result.push({project,label,note:detail==="cash"?"Подтверждённых поступлений в источниках нет":"Подтверждённого плана в источниках нет"});
 }
 return result;
}

function LegacyGreenReinvestmentDetails({balance,onClose}){
 const verified=Number.isFinite(balance?.amountUSD);
 return n.jsxs("div",{id:"source-finance-details",className:"source-finance-details",children:[
  n.jsxs("div",{className:"source-finance-detail-heading",children:[
   n.jsx("h3",{children:"К перевложению · старый Green Village"}),
   n.jsx("button",{type:"button",className:"record-link",onClick:onClose,children:"Скрыть ×"})
  ]}),
  verified&&Number.isFinite(balance.cashPaidUSD)&&n.jsx("dl",{className:"legacy-green-cash-comparison",children:[
   ["Внесли клиенты из сверенного списка",balance.cashPaidUSD],
   ["Деньги, которые ещё к перевложению",balance.amountUSD]
  ].map(([label,amount])=>n.jsxs("div",{children:[n.jsx("dt",{children:label}),n.jsx("dd",{children:g(amount)+" USD"})]},label))}),
  n.jsx("p",{className:"source-finance-context",children:verified?balance.description:"Остаток сверяется по фактическим оплатам, проведённым зачётам и возвратам клиентов."}),
  verified&&balance.checkedDate&&n.jsxs("p",{className:"source-finance-context",children:["Проверено ",n.jsx("time",{dateTime:balance.checkedDate,children:constructionDateText(balance.checkedDate)})]})
 ]});
}

function SourceFinanceCashReconciliation({data,ledger,activeTotal,sourceNames}){
 if(!ledger)return null;
 const outside=[...ledger.projects].filter(([name,entry])=>!sourceNames.has(name)&&name!=="Не указан в источнике"&&entry.cash.length)
  .map(([name,entry])=>[name==="Green Village"?legacyGreenVillageLabel:name,sourceOverdueTotal(entry.cash)]);
 const withoutProject=sourceOverdueTotal(ledger.unassigned);
 const allCash=sourceOverdueTotal(ledger.cashRows);
 const numbers=[
  ["По действующим проектам",activeTotal],...outside,
  ...(withoutProject?[["Без проекта в Финансисте",withoutProject]]:[]),
  ["Все поступления по Финансисту",allCash]
 ];
 return n.jsxs("details",{className:"source-finance-method overview-finance-reconciliation",children:[
  n.jsx("summary",{children:"Как сверены поступления"}),
  n.jsx("p",{children:"Клиентские оплаты через транзитные счета включены. Внутренние переводы и зачёты учитываются без повторного начисления поступлений."}),
  n.jsx("dl",{children:numbers.map(([name,value])=>n.jsxs("div",{children:[n.jsx("dt",{children:name}),n.jsx("dd",{children:csMoney(value)})]},name))}),
  n.jsx("p",{children:"Поступления действующих проектов по способу привязки"}),
  n.jsx(FinancierCashAllocation,{rows:ledger.cashRows.filter(row=>sourceNames.has(row.project))}),
  Number.isFinite(data.cashReceived)&&n.jsxs("p",{children:["Сводный итог Fact Payments с подтверждёнными корректировками · ",n.jsx("strong",{children:csMoney(data.cashReceived)})]}),
  Number.isFinite(data.clientRefunds)&&n.jsxs("p",{children:["Возвраты клиентам по Финансисту · ",csMoney(data.clientRefunds),". Поступления показаны до вычета возвратов."]})
 ]});
}

function SourceFinanceSummary({rows}){
 const [detail,setDetail]=C.useState("");
 const today=usePortfolioBaliDate();
 const record=sourceFinanceSummaryRecord(rows);
 if(!record)return null;
 const ledger=financierLedger(rows),data=record.data,greenBalance=data.legacyGreenReinvestmentBalance;
 const sourceNames=activeFinancierProjectNames(rows);
 const overdueSnapshot=financierOverdueSnapshot(rows);
 const overduePaymentsInTotal=sourceOverdueRowsOn(overdueSnapshot,today).filter(row=>sourceOverdueActive(row)&&(!ledger||sourceNames.has(row.project)));
 const overdueAmount=overdueSnapshot?sourceOverdueTotal(overduePaymentsInTotal):null;
 const overdueReview=detail==="overdue"?overviewContractualOverdue(rows,data,today):null;
 const activeCash=ledger?sourceOverdueTotal(ledger.cashRows.filter(row=>sourceNames.has(row.project))):Number(data.cashReceived);
 const totalCash=ledger?sourceOverdueTotal(ledger.cashRows):activeCash;
 const activePlanRows=ledger?.planRows.filter(row=>!row.isLegacy&&sourceNames.has(row.project))||[];
 const activePlan=ledger?sourceOverdueTotal(activePlanRows):Number(data.expectedOther);
 const afterConstruction=sourceOverdueTotal(activePlanRows.filter(row=>row.handoverAgreement?.when==="constructionComplete"));
 const checkedDate=sourceFinanceCheckedDate(data);
 const showGreenBalance=greenBalance?.overviewReady===true&&Number.isFinite(greenBalance.amountUSD);
 const metrics=[
  ["cash","Получено от клиентов",totalCash,ledger?"За весь период, включая старый Green Village":sourceCashStartCaption(data.cashStartDate)],
  ["expected","Осталось получить от клиентов",activePlan,afterConstruction>0?"В том числе после завершения строительства · "+csMoney(afterConstruction):"По действующему плану"],
  ["overdue","Просроченная задолженность от клиентов",overdueAmount,"Входит в плановые платежи"],
  ...(showGreenBalance?[["green","К перевложению",greenBalance.amountUSD,legacyGreenVillageLabel]]:[])
 ];
 const showTable=detail==="cash"||detail==="expected";
 const items=showTable?sourceFinanceProjectRows(rows,data,detail):[];
 const planUrl=data.planSourceUrl||data.sourceUrl||sourceFinanceDefaultUrl;
 const metricValue=value=>Number.isFinite(value)?[g(value),n.jsx("small",{children:" USD"})]:"—";
 const totalRow=ledger&&n.jsxs("tfoot",{children:n.jsxs("tr",{children:[
  n.jsx("th",{scope:"row",children:detail==="cash"?"Итого":"По действующим проектам"}),
  ...[detail==="cash"?totalCash:activeCash,activePlan,overdueAmount].map((value,index)=>n.jsx("td",{className:"amount",children:Number.isFinite(value)?g(value):"—"},index))
 ]})});
 return n.jsxs("section",{className:"panel source-finance-summary","aria-label":"Расчёты с клиентами",children:[
  n.jsxs("div",{className:"source-finance-heading",children:[
   n.jsxs("div",{children:[
    n.jsx("h2",{children:"Расчёты с клиентами"}),
    ledger?n.jsx(FinancierVerification,{ledger}):checkedDate&&n.jsx("p",{children:"Проверено "+formatSourceFinanceDate(checkedDate)})
   ]}),
   clientSearchSourceLink(planUrl,"Открыть Финансист")
  ]}),
  n.jsx("div",{className:"source-finance-metrics",style:{"--source-finance-columns":metrics.length},children:metrics.map(([key,label,value,note])=>n.jsxs("button",{
   type:"button",className:"source-finance-metric "+key+(detail===key?" selected":""),"aria-expanded":detail===key,"aria-controls":"source-finance-details",
   onClick:()=>setDetail(detail===key?"":key),children:[
    n.jsx("span",{className:"source-finance-label",children:label}),
    n.jsx("strong",{children:metricValue(value)}),
    n.jsx("span",{className:"source-finance-note",children:note}),
    n.jsx("span",{className:"source-finance-arrow","aria-hidden":true})
   ]
  },key))}),
  detail==="overdue"&&n.jsx(SourceFinanceOverdueDetails,{snapshot:overdueSnapshot,payments:overduePaymentsInTotal,today,onClose:()=>setDetail(""),contractualReview:overdueReview}),
  detail==="green"&&showGreenBalance&&n.jsx(LegacyGreenReinvestmentDetails,{balance:greenBalance,onClose:()=>setDetail("")}),
  showTable&&n.jsxs("div",{id:"source-finance-details",className:"source-finance-details",children:[
   n.jsxs("div",{className:"source-finance-detail-heading",children:[
    n.jsx("h3",{children:metrics.find(item=>item[0]===detail)?.[1]+" · по проектам"}),
    n.jsx("button",{type:"button",className:"record-link",onClick:()=>setDetail(""),children:"Скрыть ×"})
   ]}),
   n.jsx("div",{className:"source-finance-table-scroll",children:n.jsxs("table",{className:"source-finance-table",children:[
    n.jsx("thead",{children:n.jsx("tr",{children:["Проект","Получено, USD","Осталось получить, USD","Из них просрочено, USD"].map(title=>n.jsx("th",{scope:"col",children:title},title))})}),
    n.jsx("tbody",{children:items.map(item=>n.jsxs("tr",{children:[
     n.jsxs("td",{children:[item.label,item.note&&n.jsx("small",{className:"source-finance-project-note",children:item.note})]}),
     ...[item.cash,item.expected,item.problem].map((value,index)=>n.jsx("td",{className:"amount",children:Number.isFinite(value)?g(value):"—"},index))
    ]},item.project))}),
    totalRow
   ]})}),
   detail==="cash"&&n.jsx(SourceFinanceCashReconciliation,{data,ledger,activeTotal:activeCash,sourceNames}),
   detail==="expected"&&data.unpaidReview&&n.jsxs("details",{className:"source-finance-method",children:[
    n.jsx("summary",{children:"Проверенные неоплаченные суммы · уже включены в итог"}),
    n.jsx("p",{children:csMoney(Number(data.unpaidReview.total))+" по этим юнитам учтены в остатке."}),
    n.jsx("div",{className:"source-finance-table-scroll",children:n.jsxs("table",{className:"source-finance-table",children:[
     n.jsx("thead",{children:n.jsx("tr",{children:["Проект / юнит","Клиент","Неоплачено, USD","Статус в Лист1"].map(label=>n.jsx("th",{scope:"col",children:label},label))})}),
     n.jsx("tbody",{children:(data.unpaidReview.items||[]).map(item=>n.jsxs("tr",{children:[
      n.jsx("td",{children:item.unit}),n.jsx("td",{children:item.client}),n.jsx("td",{className:"amount",children:g(Number(item.amount))}),n.jsx("td",{children:item.status})
     ]},item.unit))})
    ]})})
   ]})
  ]}),
  n.jsxs("details",{className:"source-finance-method source-finance-calculation",children:[
   n.jsx("summary",{className:"source-finance-calculation-toggle",children:"Подробности расчёта"}),
   n.jsxs("div",{children:[
    n.jsx("p",{children:"Поступления и остаток по действующим проектам сверены по Финансисту. Общий договор учитывается один раз."}),
    n.jsx("p",{children:"В просрочку входят открытые платежи старше 30 календарных дней по датам Финансиста. Договорные сроки указаны отдельно в карточках сделок."}),
    ledger&&detail!=="cash"&&n.jsx(SourceFinanceCashReconciliation,{data,ledger,activeTotal:activeCash,sourceNames}),
    data.actualSourceUrl&&clientSearchSourceLink(data.actualSourceUrl,"Fact Payments")
   ]})
  ]})
 ]});
}

function aD(e,a){let t=e.filter(e=>"payment"===e.kind&&e.data.deal===a.id),n=new Set(t.map(e=>e.id)),s=e.filter(e=>"receipt"===e.kind&&n.has(String(e.data.payment))),i=new Set(t.filter(e=>"Штраф"===e.data.purpose).map(e=>e.id)),l=s.filter(e=>i.has(String(e.data.payment))),r=t.filter(e=>i.has(e.id)).reduce((e,a)=>e+Math.round(100*budgetAmount(a)),0)/100,d=l.filter(e=>"Подтверждено"===e.data.status&&(!e.data.method||"Деньги"===e.data.method)).reduce((e,a)=>e+Math.round(100*budgetAmount(a)),0)/100,c=l.filter(e=>"Подтверждено"===e.data.status&&["Зачёт","Прощение долга"].includes(String(e.data.method))).reduce((e,a)=>e+Math.round(100*budgetAmount(a)),0)/100,o=e=>s.filter(a=>!i.has(String(a.data.payment))&&"Подтверждено"===a.data.status&&(a.data.method||"Деньги")===e).reduce((e,a)=>e+Math.round(100*budgetAmount(a)),0),u=o("Деньги"),m=o("Зачёт"),h=o("Прощение долга"),p=s.filter(e=>!i.has(String(e.data.payment))&&"Подтверждено"===e.data.status&&"Зачёт"===e.data.method&&budgetResaleReceipt(e)).reduce((e,a)=>e+Math.round(100*budgetAmount(a)),0),x=Math.round(100*Number(a.data.price)),j=u+m+h;return{payments:t,receipts:s,penaltyAccrued:r,penaltyCash:d,penaltyCredits:c,penaltyRemaining:Math.max(0,Math.round((r-d-c)*100))/100,principalReceipts:s.filter(e=>!i.has(String(e.data.payment))),resaleCovered:p/100,price:x/100,cash:u/100,credit:(m-p)/100,forgiven:h/100,settled:j/100,remaining:Math.max(0,x-j)/100,overpayment:Math.max(0,j-x)/100}}function isSupersededPayment(row){
 return row.kind==="payment"&&typeof row.data.supersededByPaymentId==="string"&&row.data.supersededByPaymentId!==""&&row.data.supersededByPaymentId!==row.id;
}
function budgetAmount(row){
 const value=Number(row.data.amount)||0;
 if(row.kind==="receipt"&&/^budget-adjustment:(cash|resale):minus:/.test(String(row.data.sourceKey||"")))return -value;
 if(isSupersededPayment(row)||row.kind==="payment"&&String(row.data.sourceKey||"").startsWith("budget-adjustment-anchor:"))return 0;
 return value;
}
function budgetResaleReceipt(row){return !!row.data.resaleDeal||row.kind==="receipt"&&String(row.data.sourceKey||"").startsWith("budget-adjustment:resale:")}
function budgetOffer(deal){let match=String(deal.data.notes||"").match(/(?:^|\n)Цена предложения при перепродаже \(USD\): ([0-9]+(?:\.[0-9]+)?)(?=\n|$)/);return match?Number(match[1]):""}
function budgetSetOffer(notes,value){let clean=String(notes||"").replace(/(?:^|\n)Цена предложения при перепродаже \(USD\): [0-9]+(?:\.[0-9]+)?(?=\n|$)/g,"").trim();return clean+(value===""?"":(clean?"\n":"")+"Цена предложения при перепродаже (USD): "+value)}
function budgetParse(value,optional=false){if(optional&&String(value).trim()==="")return "";if(String(value).trim()==="")throw Error("Заполните числовые поля.");let num=Number(value);if(!Number.isFinite(num)||num<0||num>1e10)throw Error("Укажите сумму от 0 до 10 000 000 000 USD.");return Math.round(num*100)/100}
function budgetResales(rows,deal){let totals=aD(rows,deal),ids=new Set(totals.principalReceipts.filter(r=>r.data.resaleDeal).map(r=>r.data.resaleDeal));return deal.data.saleType==="Перепродажа инвестора"?[deal]:rows.filter(r=>r.kind==="deal"&&r.data.saleType==="Перепродажа инвестора"&&r.data.unit===deal.data.unit&&(ids.has(r.id)||r.data.sellerClient===deal.data.client)&&r.data.status!=="Расторгнута")}
function coBuyerDisplay(value){let text=String(value??"").trim();return !text||/^(?:не указано|не указан|не указаны|не указана|—|-)$/i.test(text)?"—":value}
function firstUnitSale(rows,unitId){let sales=rows.filter(r=>r.kind==="deal"&&r.data.unit===unitId&&r.data.saleType==="Продажа компании"&&["Действует","Завершена"].includes(r.data.status));if(sales.length===1)return{deal:sales[0],ambiguous:false};if(!sales.length)return{deal:undefined,ambiguous:false};let dated=sales.filter(r=>r.data.signatureDate).sort((a,b)=>String(a.data.signatureDate).localeCompare(String(b.data.signatureDate)));if(dated.length===sales.length&&dated[0].data.signatureDate!==dated[1].data.signatureDate)return{deal:dated[0],ambiguous:false};return{deal:undefined,ambiguous:true}}
function latestUnitSale(rows,unitId){let sales=rows.filter(r=>r.kind==="deal"&&r.data.unit===unitId&&["Действует","Завершена"].includes(r.data.status));let last=sales.filter(r=>!sales.some(next=>next.id!==r.id&&next.data.saleType==="Перепродажа инвестора"&&next.data.sellerClient&&next.data.sellerClient===r.data.client));if(last.length===1)return{deal:last[0],ambiguous:false};if(!sales.length)return{deal:undefined,ambiguous:false};let dated=last.filter(r=>r.data.signatureDate).sort((a,b)=>String(b.data.signatureDate).localeCompare(String(a.data.signatureDate)));if(dated.length===last.length&&dated.length>1&&dated[0].data.signatureDate!==dated[1].data.signatureDate)return{deal:dated[0],ambiguous:false};return{deal:undefined,ambiguous:true}}
function budgetCurrentResale(rows,unit){return unit.data.status==="Перепродажа"&&unit.data.price!==""&&unit.data.price!=null&&Number.isFinite(Number(unit.data.price))?g(Number(unit.data.price))+" USD":"Не указана"}
function budgetAutoCoverage(){return false}
function budgetCoverageAmount(price,cash){return Math.max(0,Math.round((Number(price)-Number(cash))*100)/100)}
function BudgetNumbers({deal,priceDeal=deal,unit,rows,onClose,onRefresh}){
 let autoCovered=budgetAutoCoverage(unit,rows,deal);
 let totals=aD(rows,deal),resales=budgetResales(rows,deal);
 let [values,setValues]=(0,C.useState)(()=>({price:String(aD(rows,priceDeal).price),cash:String(totals.cash),covered:String(totals.resaleCovered),offer:String(unit.data.status==="Перепродажа"?(unit.data.price??""):"")}));
 let [busy,setBusy]=(0,C.useState)(false),[error,setError]=(0,C.useState)("");
 let fields=[{key:"price",label:priceDeal.data.saleType==="Продажа компании"?"Цена первичной продажи, USD":"Цена заключённой сделки, USD"},{key:"cash",label:"Получено деньгами, USD"},{key:"offer",label:"Текущая цена перепродажи, USD",optional:true},{key:"covered",label:"Покрыто из перепродажи, USD"}];
 async function save(ev){ev.preventDefault();setError("");let desired;try{desired=Object.fromEntries(fields.map(f=>[f.key,budgetParse(values[f.key],f.optional)]))}catch(e){setError(e.message);return}setBusy(true);let touched=false;
  async function post(kind,row,data){let response=await (0,H.St)("/api/workspace",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({kind,id:row?.id,version:row?.version,data})}),result=await response.json();if(!response.ok)throw Error((result.error||"Не удалось сохранить")+" [HTTP "+response.status+"]");touched=true;return result}
  try{
   let fresh=await onRefresh();if(!fresh)throw Error("Не удалось загрузить актуальные данные. Изменения не сохранены.");
   let actual=fresh.find(r=>r.id===deal.id);if(!actual)throw Error("Сделка не найдена.");let current=aD(fresh,actual);
   if(actual.version!==deal.version||Math.round(current.cash*100)!==Math.round(totals.cash*100)||Math.round(current.resaleCovered*100)!==Math.round(totals.resaleCovered*100))throw Error("Бюджет изменился. Закройте форму и откройте её заново.");
   let actualResales=budgetResales(fresh,actual);if(actualResales.map(r=>r.id).sort().join()!==resales.map(r=>r.id).sort().join()||actualResales.some(r=>r.version!==resales.find(x=>x.id===r.id)?.version))throw Error("Перепродажа изменилась. Откройте форму заново.");
   let actualUnit=fresh.find(r=>r.id===unit.id);if(Object.hasOwn(desired,"offer")&&(!actualUnit||actualUnit.version!==unit.version))throw Error("Юнит изменился. Откройте форму заново.");let actualPrice=fresh.find(r=>r.id===priceDeal.id);if(!actualPrice||actualPrice.version!==priceDeal.version)throw Error("Цена сделки изменилась. Откройте форму заново.");let data={...actualPrice.data,price:desired.price};if(Object.hasOwn(desired,"offer"))p.unit.parse({...ay("unit"),...actualUnit.data,price:desired.offer});
   p.deal.parse({...ay("deal"),...data});
   if(JSON.stringify(data)!==JSON.stringify(actualPrice.data))await post("deal",actualPrice,{...ay("deal"),...data});
   if(Object.hasOwn(desired,"offer")&&desired.offer!==actualUnit.data.price)await post("unit",actualUnit,{...ay("unit"),...actualUnit.data,price:desired.offer});
   for(let row of actualResales.filter(r=>r.id!==actual.id)){if(Object.hasOwn(desired,row.id)&&desired[row.id]!==row.data.price)await post("deal",row,{...ay("deal"),...row.data,price:desired[row.id]})}
   let adjustments=[{kind:"cash",method:"Деньги",diff:Math.round((desired.cash-current.cash)*100)/100,before:current.cash,after:desired.cash},{kind:"resale",method:"Зачёт",diff:autoCovered?0:Math.round((desired.covered-current.resaleCovered)*100)/100,before:current.resaleCovered,after:desired.covered}].filter(x=>x.diff!==0);
   if(adjustments.length){
    let payment=current.payments.find(r=>r.data.purpose!=="Штраф"),day=new Date().toLocaleDateString("en-CA"),anchorKey="budget-adjustment-anchor:"+actual.id;
    if(!payment){await post("payment",null,{...ay("payment"),name:"Учётная строка корректировок бюджета",deal:actual.id,amount:1,rule:"Дата",month:"",dueDate:"",stage:"",offset:0,status:"Ожидаем",purpose:"Прочее",sourceKey:anchorKey,notes:"Техническая связь для корректировок бюджета. Договорной график и плановая сумма не задаются."});let refreshed=await onRefresh();if(!refreshed)throw Error("Обновите данные перед повторным сохранением.");payment=refreshed.find(r=>r.kind==="payment"&&r.data.sourceKey===anchorKey);if(!payment)throw Error("Учётная строка не найдена после сохранения.")}
    for(let adj of adjustments)await post("receipt",null,{...ay("receipt"),name:"Корректировка бюджета: "+(adj.kind==="cash"?"получено деньгами":"покрыто из перепродажи"),payment:payment.id,amount:Math.abs(adj.diff),date:day,status:"Подтверждено",method:adj.method,resaleDeal:adj.kind==="resale"?(actualResales.length===1?actualResales[0].id:""):"",sourceKey:"budget-adjustment:"+adj.kind+":"+(adj.diff<0?"minus":"plus")+":"+crypto.randomUUID(),notes:"Корректировка из блока «Бюджет юнита». Было: "+adj.before+" USD. Стало: "+adj.after+" USD. Изменение: "+(adj.diff>0?"+":"")+adj.diff+" USD. Исходные поступления сохранены."});
   }
   let checked=await onRefresh();if(!checked)throw Error("Сохранено, но проверка недоступна. Закройте форму и обновите данные.");let confirmed=checked.find(r=>r.id===actual.id),result=aD(checked,confirmed);
   if(aD(checked,checked.find(r=>r.id===actualPrice.id)).price!==desired.price||result.cash!==desired.cash||!autoCovered&&result.resaleCovered!==desired.covered||Object.hasOwn(desired,"offer")&&checked.find(r=>r.id===unit.id)?.data.price!==desired.offer)throw Error("Часть данных не совпала после сохранения. Обновите бюджет перед повторной попыткой.");
   ap.oR.success("Бюджет сохранён и проверен");onClose();
  }catch(e){if(touched)await onRefresh();setError((touched?"Часть изменений сохранена. Закройте форму и проверьте бюджет. ":"")+e.message)}finally{setBusy(false)}
 }
 return (0,n.jsx)(P,{open:true,onOpenChange:open=>{if(!open&&!busy)onClose()},children:(0,n.jsxs)(K,{className:"budget-numbers-dialog",style:{maxWidth:"480px"},children:[(0,n.jsxs)(I,{children:[(0,n.jsx)(Y,{children:"Бюджет юнита — редактирование"}),(0,n.jsx)(B,{children:"Юнит "+unit.data.name+" · "+deal.data.name})]}),(0,n.jsxs)("form",{onSubmit:save,children:[(0,n.jsxs)("div",{style:{display:"grid",gap:"14px",padding:"8px 0"},children:[...fields.map(f=>(0,n.jsxs)("label",{style:{display:"grid",gap:"5px"},children:[(0,n.jsx)("span",{children:f.label}),(0,n.jsx)("input",{type:"number",min:0,max:1e10,step:"0.01",required:!f.optional,value:autoCovered&&f.key==="covered"?budgetCoverageAmount(values.price,values.cash):values[f.key],readOnly:autoCovered&&f.key==="covered",disabled:busy,"aria-label":f.label,onChange:e=>setValues(v=>({...v,[f.key]:e.target.value})),style:{width:"100%",border:"1px solid #cbd5e1",borderRadius:"8px",padding:"10px",fontSize:"16px"}})]},f.key)),(0,n.jsx)("p",{style:{fontSize:"13px",color:"#64748b"},children:autoCovered?"Покрыто из перепродажи рассчитывается автоматически: цена первичной продажи минус получено деньгами.":"Изменения полученной суммы и покрытия сохраняются отдельными корректировками. Исходные поступления остаются в истории."}),error&&(0,n.jsx)("p",{role:"alert",style:{color:"#b91c1c"},children:error})]}),(0,n.jsxs)("div",{style:{display:"flex",justifyContent:"flex-end",gap:"8px",marginTop:"12px"},children:[(0,n.jsx)(F,{type:"button",variant:"outline",disabled:busy,onClick:onClose,children:"Отмена"}),(0,n.jsx)(F,{type:"submit",disabled:busy,children:busy?"Сохраняем…":"Сохранить"})]})]})]})})
}
function DealFinanceSummary({unit,rows,onClose}){
 let pending=rows.filter(r=>r.kind==="deal"&&r.data.unit===unit.id).sort((a,b)=>String(a.data.signatureDate||a.created||"").localeCompare(String(b.data.signatureDate||b.created||""))),ordered=[],last="";
 while(pending.length){let i=pending.findIndex(r=>last?r.data.sellerClient===last:r.data.saleType==="Продажа компании");if(i<0)i=0;let d=pending.splice(i,1)[0];ordered.push(d);last=d.data.client}
 let name=id=>rows.find(r=>r.id===id)?.data.name||"Не указано",company=rows.find(r=>r.id===unit.data.project)?.data.legalEntity||"Компания";
 return n.jsx(P,{open:true,onOpenChange:open=>{if(!open)onClose()},children:n.jsxs(K,{style:{maxWidth:760,maxHeight:"85vh",overflowY:"auto"},children:[n.jsx(UnitBackButton,{onClick:onClose}),n.jsxs(I,{children:[n.jsx(Y,{children:"Краткая история продаж"}),n.jsx(B,{children:"Юнит "+unit.data.name+" · актуальные данные карточки"})]}),...ordered.map((deal,index)=>{
 let total=aD(rows,deal),covered=total.resaleCovered,remaining=total.remaining;
 let cash=financierDealCash(rows,deal),cashLabel=financierDealReceiptLabel(cash),pendingNote=cash===null?paymentVerificationNote(verifiedDocumentRefs(rows,deal)):"",fields=[[index===0?"Цена первичной продажи":"Цена продажи",total.price],...(!pendingNote?[[cashLabel,cash??total.cash]]:[]),...(covered>0?[["Покрыто из перепродажи",covered]]:[]),...(total.credit>0?[["Зачтено",total.credit]]:[]),...(total.forgiven>0?[["Прощено",total.forgiven]]:[]),...(!unitDealSettlement(deal,total)?[[pendingNote?"Сумма по графику договора":"Остаток по договору",remaining]]:[])];
 return n.jsxs("section",{style:{border:"1px solid #d8e2ef",borderRadius:10,padding:16,marginTop:12},children:[n.jsx("h3",{style:{fontSize:16,fontWeight:600,marginBottom:12},children:(index+1)+". "+(deal.data.saleType==="Продажа компании"?company:name(deal.data.sellerClient))+" → "+name(deal.data.client)}),n.jsx("dl",{style:{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:12},children:fields.map(([label,value])=>n.jsxs("div",{children:[n.jsx("dt",{style:{fontSize:12,color:"#64748b"},children:label}),n.jsx("dd",{style:{fontSize:16,fontWeight:600,margin:0},children:[g(value)+" USD",label===cashLabel&&n.jsx(UnitSettlementBadge,{deal,totals:total})]})]},label))}),!unitDealSettlement(deal,total)&&n.jsx("p",{style:{fontSize:14,marginTop:12,color:"#92400e"},children:pendingNote||(deal.data.status==="Расторгнута"?"Договор расторгнут":"Ожидается оплата")})]},deal.id)
 }),n.jsx(F,{variant:"outline",onClick:onClose,children:"Закрыть"})]})})
}

function UnitContractLinks({value}){
 const links=[...new Set(J(contractDisplayText(value)).map(link=>link.href))];
 return links.length?n.jsx("span",{className:"unit-contract-links",children:links.map((href,index)=>
  n.jsx("a",{href,target:"_blank",rel:"noopener noreferrer",onClick:event=>event.stopPropagation(),children:index===0?"Открыть договор":"Документ "+(index+1)},href)
 )}):null;
}
function unitDealSettlement(deal,totals){
 if(!deal||!totals||totals.price<=0||totals.remaining>0||["Расторгнута","Черновик"].includes(deal.data.status))return "";
 return totals.forgiven>0?"Расчёт закрыт":"Полностью оплачено";
}
function UnitSettlementBadge({deal,totals}){
 const label=unitDealSettlement(deal,totals);
 return label?n.jsx("span",{className:"unit-settlement-badge",children:label}):null;
}
function UnitBackButton({onClick,toolbar=false}){
 return n.jsxs(F,{type:"button",variant:"ghost",className:"unit-back-button"+(toolbar?" unit-back-toolbar":""),onClick,children:[
  n.jsx("svg",{"aria-hidden":"true",width:17,height:17,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",
   children:n.jsx("path",{d:"M19 12H5m0 0 6 6m-6-6 6-6"})}),
  "Назад"
 ]});
}

function aA({unit:e,rows:a,onSelect:t,onRefresh:refreshBudget}){let [budgetEditing,setBudgetEditing]=(0,C.useState)(null),[summaryOpen,setSummaryOpen]=(0,C.useState)(false);const sharedAgreement=wholeHotelUnitAgreement(a,e);if(sharedAgreement)return n.jsx(WholeHotelAgreementPanel,{agreement:sharedAgreement.agreement,rows:a,unit:e});let s=firstUnitSale(a,e.id).deal,latestPriceDeal=s,i=a.filter(a=>"deal"===a.kind&&a.data.unit===e.id);let unitOffer=e.data.status==="Перепродажа"?(e.data.price??""):"";function l(e,contractCard=false){let autoCovered=false,i=aD(a,e),cash=financierDealCash(a,e),pendingNote=cash===null?paymentVerificationNote(verifiedDocumentRefs(a,e)):"";let l=a.find(a=>a.id===e.data.client),resaleIds=new Set(i.principalReceipts.filter(r=>r.data.resaleDeal).map(r=>r.data.resaleDeal)),resales="Перепродажа инвестора"===e.data.saleType?[e]:a.filter(r=>"deal"===r.kind&&"Перепродажа инвестора"===r.data.saleType&&r.data.unit===e.data.unit&&(resaleIds.has(r.id)||r.data.sellerClient===e.data.client)&&"Расторгнута"!==r.data.status);return(0,n.jsxs)("section",{className:"unit-budget","aria-label":`Бюджет сделки ${e.data.name}`,children:[(0,n.jsxs)("div",{className:"unit-budget-heading",children:[(0,n.jsx)("h3",{children:e.id===s?.id?"Бюджет юнита":"Бюджет сделки"}),(0,n.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:"12px",marginLeft:"auto"},children:[(0,n.jsx)("span",{style:{display:"inline-flex",alignItems:"center",padding:"3px 8px",borderRadius:6,fontSize:12,lineHeight:1.4,background:e.data.status==="Завершена"?"#dcfce7":"#e8eef7",color:e.data.status==="Завершена"?"#166534":"#526780",whiteSpace:"nowrap"},children:e.data.status})]})]}),(0,n.jsx)("p",{children:e.id===s?.id?unitClientChain(a,a.find(r=>r.kind==="unit"&&r.id===e.data.unit)):[e.data.saleType||"Сделка", " · ",l?.data.name||"Клиент не указан"]}),(0,n.jsxs)("div",{className:"unit-budget-grid",children:[(0,n.jsxs)("div",{children:[(0,n.jsx)("span",{children:e.id===s?.id?"Цена первичной продажи":"Цена заключённой сделки"}),(0,n.jsxs)("strong",{children:[g(e.id===s?.id&&latestPriceDeal?aD(a,latestPriceDeal).price:i.price)," USD"]})]}),!contractCard&&!/^Продан[ао]?$/i.test(String(a.find(r=>r.kind==="unit"&&r.id===e.data.unit)?.data.status||""))&&(0,n.jsxs)("div",{children:[(0,n.jsx)("span",{children:"Текущая цена перепродажи"}),(0,n.jsx)("strong",{children:budgetCurrentResale(a,a.find(r=>r.kind==="unit"&&r.id===e.data.unit)||{data:{}})})]}),(0,n.jsxs)("div",{children:[(0,n.jsx)("span",{children:pendingNote?"Поступления по договору":financierDealReceiptLabel(cash)}),pendingNote?n.jsx("strong",{children:"На сверке"}):(0,n.jsxs)("strong",{children:[g(cash??i.cash)," USD",(0,n.jsx)(UnitSettlementBadge,{deal:e,totals:i})]})]}),autoCovered?(0,n.jsxs)("div",{children:[(0,n.jsx)("span",{children:"Покрыто из перепродажи"}),(0,n.jsxs)("strong",{style:{color:"#2859b8"},children:[g(i.resaleCovered)," USD"]})]}):i.resaleCovered>0&&(0,n.jsx)(aw,{rows:a,receipts:i.principalReceipts,amount:i.resaleCovered,onSelect:t}),i.credit>0&&(0,n.jsx)(aC,{receipts:i.principalReceipts.filter(e=>!budgetResaleReceipt(e)),amount:i.credit,onSelect:t}),i.forgiven>0&&(0,n.jsxs)("div",{children:[(0,n.jsx)("span",{children:"Прощено"}),(0,n.jsxs)("strong",{children:[g(i.forgiven)," USD"]})]}),!unitDealSettlement(e,i)&&(0,n.jsxs)("div",{className:"budget-balance",children:[(0,n.jsx)("span",{children:pendingNote?"Сумма по графику договора":"Расторгнута"===e.data.status?"Остаток по расчёту расторгнутой сделки":"Остаток по договору"}),(0,n.jsxs)("strong",{children:[g(i.remaining)," USD"]})]}),i.overpayment>0&&(0,n.jsxs)("div",{children:[(0,n.jsx)("span",{children:"Превышение погашения над ценой"}),(0,n.jsxs)("strong",{children:[g(i.overpayment)," USD"]})]})]}),!unitDealSettlement(e,i)&&(0,n.jsx)("p",{className:"budget-note",children:"Остаток = стоимость договора − полученные деньги − покрытие из перепродажи − зачёты − прощение. Учитываются только подтверждённые поступления, независимо от их распределения по графику."}),pendingNote&&n.jsx("p",{className:"budget-note",children:pendingNote}),i.penaltyAccrued>0&&(0,n.jsx)(aS,{accrued:i.penaltyAccrued,cash:i.penaltyCash,credits:i.penaltyCredits,remaining:i.penaltyRemaining}),!pendingNote&&!i.receipts.length&&(0,n.jsx)("p",{className:"budget-warning",children:"Поступления в систему не внесены. Нулевая сумма не подтверждает отсутствие оплат."}),!i.payments.length&&(0,n.jsx)("p",{className:"budget-warning",children:"График платежей пока не заполнен."}),i.receipts.some(e=>"На проверке"===e.data.status)&&(0,n.jsx)("p",{className:"budget-warning",children:"Есть поступления на проверке — они пока не уменьшают остаток."}),(0,n.jsxs)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,marginTop:12},children:[!contractCard&&(0,n.jsx)(F,{variant:"outline",style:{fontSize:14,height:36,padding:"8px 12px"},onClick:()=>setSummaryOpen(true),children:"Открыть сделку и график"}),refreshBudget&&(0,n.jsx)(F,{type:"button",variant:"ghost",size:"icon",style:{width:"28px",height:"28px"},title:"Редактировать цифры бюджета","aria-label":"Редактировать бюджет юнита",onClick:()=>setBudgetEditing(e),children:(0,n.jsx)(D.A,{size:16})})]})]},e.id)}function receiptClientHistory(){let groups=new Map;for(let deal of [s,...i.filter(d=>d.id!==s?.id)].filter(Boolean)){let key=deal.data.client||deal.id,group=groups.get(key);if(!group){group={key,name:a.find(r=>r.kind==="client"&&r.id===deal.data.client)?.data.name||"—",receipts:new Map};groups.set(key,group)}for(let receipt of aD(a,deal).receipts)group.receipts.set(receipt.id,receipt)}return(0,n.jsxs)("details",{className:"unit-budget-receipts",children:[(0,n.jsx)("summary",{style:{paddingLeft:12},children:"История поступлений"}),...Array.from(groups.values()).map(group=>(0,n.jsxs)(groups.size===1?"div":"details",{className:"unit-budget-receipts",style:{marginTop:4},children:[groups.size>1&&(0,n.jsxs)("summary",{style:{padding:"6px 0 6px 12px",fontSize:14},children:[group.name," (",group.receipts.size,")"]}),group.receipts.size?Array.from(group.receipts.values()).sort((x,y)=>String(y.data.date).localeCompare(String(x.data.date))).map(receipt=>(0,n.jsxs)("button",{className:"related",onClick:()=>t(receipt),children:[(0,n.jsxs)("span",{children:[String(receipt.data.date).split("-").reverse().join(".")," · ",receipt.data.method||"Деньги","Не указан"!==S(a.find(r=>r.id===receipt.data.payment))?` · ${S(a.find(r=>r.id===receipt.data.payment))}`:"",(0,n.jsxs)("small",{children:[receipt.data.status," · ",receipt.data.name]})]}),(0,n.jsxs)("b",{children:[g(budgetAmount(receipt))," USD"]})]},receipt.id)):(0,n.jsx)("p",{children:"Записей пока нет."})]},group.key))]})}return(0,n.jsxs)("div",{className:"unit-finance",children:[summaryOpen&&(0,n.jsx)(DealFinanceSummary,{unit:e,rows:a,onClose:()=>setSummaryOpen(false)}),budgetEditing&&(0,n.jsx)(BudgetNumbers,{deal:budgetEditing,priceDeal:budgetEditing.id===s?.id&&latestPriceDeal?latestPriceDeal:budgetEditing,unit:e,rows:a,onClose:()=>setBudgetEditing(null),onRefresh:refreshBudget}),s?l(s):(0,n.jsxs)("div",{className:"notice",children:[(0,n.jsx)("h3",{children:"Бюджет юнита"}),(0,n.jsx)("p",{children:i.length?"Первичная продажа не определена. Расчёты по отдельным договорам ниже.":"Стоимость продажи и остаток пока не определены: добавьте связанную сделку."})]}),(0,n.jsxs)(i.length===1?"section":"details",{className:"unit-budget-history",children:[(0,n.jsx)(i.length===1?"h3":"summary",{style:{paddingLeft:12},children:"Договоры с клиентами"}),[s,...i.filter(deal=>deal.id!==s?.id).sort((x,y)=>String(x.data.signatureDate||x.created||"").localeCompare(String(y.data.signatureDate||y.created||"")))].filter(Boolean).map((deal,index)=>(0,n.jsxs)(i.length===1?"div":"details",{className:"unit-budget-history",children:[(0,n.jsxs)(i.length===1?"h4":"summary",{style:{fontSize:14,lineHeight:1.5,paddingLeft:12},children:[a.find(r=>r.kind==="client"&&r.id===deal.data.client)?.data.name||"Клиент не указан"," · Договор ",deal.data.name||"без номера",n.jsx(UnitContractLinks,{value:deal.data.contractDocument})]}),i.length>1||!s?l(deal,!!s||i.length>1):null]},deal.id))]}),receiptClientHistory()]})}function aU({unit:e,rows:a,onSelect:t,onEdit:i,onRefresh:refreshBudget,onReviewSaved,onDiscrepancy:l,stageTrigger:StageTrigger}){e=a.find(r=>r.kind==="unit"&&r.id===e.id)||e;let[r,d]=(0,C.useState)(!1),c=e=>a.find(a=>a.id===e),o=e=>c(e)?.data.name||"Не указано",u=ak(a,e.id),m=u.deal,h=c(m?.data.client),p=a.filter(a=>"deal"===a.kind&&a.data.unit===e.id),x=new Set(p.map(e=>e.id)),j=a.filter(e=>"payment"===e.kind&&x.has(String(e.data.deal))),g=new Set(j.map(e=>e.id)),b=[e,...p,...a.filter(e=>"client"===e.kind&&p.some(a=>a.data.client===e.id)),...j,...a.filter(e=>"receipt"===e.kind&&g.has(String(e.data.payment)))],f=new Set(b.map(e=>e.id)),y=a.filter(e=>"discrepancy"===e.kind&&f.has(String(e.data.entityId))),k=new Set(["cpsDetails","databaseDetails","reconciliationDetails","inventoryStatus","clientNameSource","clientSourceText","sourceReferences","sourceKey","sourceClientStatus","agencySource","sourceUnitType","birthDetails","positionX","positionY","notes"]);const bookingClient=unitBookingClientName(e);function v(e,t){return(0,n.jsx)("dl",{children:t.map(t=>{if("deal"===e.kind&&"agent"===t&&s(a,e.data.agency))return null;if("livingArea"===t)return(0,n.jsx)(aj,{unit:e},t);if(e.kind==="unit"&&t==="price"&&/^Продан[ао]?$/i.test(String(e.data.status||"")))return null;if(e.kind==="unit"&&t==="price")return(0,n.jsxs)("div",{children:[(0,n.jsx)("dt",{children:"Текущая цена перепродажи"}),(0,n.jsx)("dd",{children:budgetCurrentResale(a,e)})]},t);let i=(af[e.kind]||[]).find(e=>e.key===t);if(!i||"leaseholdYears"===t&&"Лизхолд"!==e.data.tenureType)return null;let l=e.kind==="unit"&&t==="project"?effectiveUnitProject(a,e)?.id:e.kind==="unit"&&t==="status"?aI(unitDisplayStatus(e)):e.data[t];if(t==="coBuyerNames")return(0,n.jsxs)("div",{children:[(0,n.jsx)("dt",{children:"Со-покупатели"}),(0,n.jsx)("dd",{children:coBuyerDisplay(l)})]},t);return(0,n.jsxs)("div",{children:[(0,n.jsx)("dt",{children:i.label}),(0,n.jsx)("dd",{children:(0,n.jsx)(V,{value:i.ref?o(l):0===l?0:l||"Не указано"})})]},t)})})}return(0,n.jsxs)("div",{className:"detail-body unit-detail-body",style:unifiedWorkbenchUnit(e,a)?{paddingTop:2}:void 0,children:[(0,n.jsxs)("div",{className:"unit-detail-actions",children:[(0,n.jsxs)(F,{onClick:i,children:["Подробнее",(0,n.jsx)(ep.A,{})]}),y.some(issue=>issue.data.status!=="Решено")&&(0,n.jsxs)(F,{variant:r?"default":"outline","aria-expanded":r,"aria-controls":"unit-review-"+e.id,onClick:()=>d(!r),children:[(0,n.jsx)(er.A,{size:16}),r?"Вернуться к карточке":`Расхождения (${y.length})`]})]}),n.jsx(FinancierUnitLedger,{ledger:financierLedger(a),entry:financierRowsFor(financierLedger(a),e)}),n.jsx(UnitCashAttribution,{unit:e,rows:a}),unitHasGreenVillageTransfer(a,e)&&(0,n.jsx)("p",{className:"green-village-transfer-caption",style:{fontSize:"12px",lineHeight:1.4,color:"#64748b",margin:"4px 0 12px"},children:"Перевложение из Green Village"}),r?(0,n.jsxs)("section",{id:"unit-review-"+e.id,className:"unit-detail-card",children:[(0,n.jsx)("h3",{children:"Расхождения и источники"}),(0,n.jsx)(F,{variant:"outline",onClick:l,children:"Отметить расхождение"}),y.map(e=>(0,n.jsxs)("button",{className:"related",onClick:()=>t(e),children:[(0,n.jsx)("span",{children:e.data.name}),(0,n.jsx)("span",{children:e.data.status})]},e.id)),!y.length&&(0,n.jsx)("p",{className:"muted-note",children:"Расхождений по юниту и связанным сделкам нет."}),(0,n.jsx)("h3",{children:"Служебные сведения и примечания"}),b.map(a=>{let t=af[a.kind].filter(e=>k.has(e.key)&&void 0!==a.data[e.key]&&""!==a.data[e.key]).map(e=>e.key);return t.length?(0,n.jsxs)("details",{className:"unit-detail-source",open:a.id===e.id,children:[(0,n.jsxs)("summary",{children:[a.id===e.id?"Юнит":({deal:"Сделка",client:"Клиент",payment:"Платёж",receipt:"Поступление"})[a.kind]," \xb7 ",a.data.name]}),v(a,t)]},a.id):null})]}):(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(aA,{unit:e,rows:a,onSelect:t,onRefresh:refreshBudget}),(0,n.jsxs)("section",{className:"unit-detail-card",children:[(0,n.jsx)("h3",{children:"О юните"}),v(e,["project","block","type","bedrooms","floor","livingArea","price","status","masterPlanUrl","tenureType","leaseholdYears"].filter(a=>"block"!==a||!!e.data.block))]}),(0,n.jsxs)("section",{className:"unit-detail-card",children:[(0,n.jsx)("h3",{children:"Владелец / клиент"}),h?(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("dl",{children:[["Имя",h.data.name],["Гражданство",h.data.citizenship],["Язык общения",h.data.communicationLanguage],["Телефон",h.data.phone],["Email",h.data.email],["Менеджер",h.data.manager],["Со-покупатели",m?.data.coBuyerNames]].map(([e,a])=>(0,n.jsxs)("div",{children:[(0,n.jsx)("dt",{children:e}),(0,n.jsx)("dd",{children:(0,n.jsx)(V,{value:e==="Со-покупатели"?coBuyerDisplay(a):a||"Не указано"})})]},e))}),(0,n.jsx)(F,{variant:"outline",style:{fontSize:14,height:36,padding:"8px 12px"},onClick:()=>t(h),children:"Карточка клиента"})]}):(0,n.jsx)("p",{className:"muted-note",children:u.ambiguous?"Есть несколько сделок; текущий владелец требует уточнения.":bookingClient?"Бронь на имя: "+bookingClient:"Клиент по текущей сделке не указан."})]}),(0,n.jsxs)("section",{className:"unit-detail-card",children:[(0,n.jsx)("h3",{children:"Сделка и документы"}),m?(0,n.jsx)(n.Fragment,{children:v(m,["name","status","signatureDate","gracePeriod","agency","agent"])}):(0,n.jsx)("p",{className:"muted-note",children:"Текущая сделка не определена."})]})]})]})}function az({deal:e,rows:a,accrued:t,onAccrue:s,onEdit:i}){let calculationSupported=!e.data.penaltyAccrualPeriod||e.data.penaltyAccrualPeriod==="Разово";let l,r,d,c,o,u,m,h,p,x,j=new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Makassar"}),b=(l=e=>Date.parse(e+"T00:00:00Z"),d=Math.max(0,...(r=a.filter(a=>"payment"===a.kind&&a.data.deal===e.id&&"Штраф"!==a.data.purpose).map(e=>({p:e,balance:y(a,e),days:Math.floor((l(j)-l(v(a,e)))/864e5)})).filter(e=>e.balance>0&&e.days>0)).map(e=>e.days)),o=(c=[30,60].map(a=>{let t=e.data[`penalty${a}Percent`],n=e.data[`penalty${a}Base`],threshold=Number(e.data[`penalty${a}Days`]||a),inclusive=e.data[`penalty${a}Boundary`]==="От",s=r.filter(row=>inclusive?row.days>=threshold:row.days>threshold),i="Стоимость объекта"===n?Number(e.data.price):s.reduce((e,a)=>e+a.balance,0);return{days:threshold,inclusive,configured:void 0!==t&&""!==t&&["Стоимость объекта","Просроченная сумма"].includes(String(n)),eligible:s.length>0,percent:Number(t||0),base:String(n||"Не указана"),baseAmount:i,amount:Math.round(i*Number(t||0))/100}})).filter(e=>e.configured&&e.eligible),u=e.data.penaltyTierMode,m=o.length>1&&!["Заменяет","Суммируется"].includes(String(u)),h="Заменяет"===u?o.slice(-1):o,p=m||!calculationSupported?null:h.reduce((e,a)=>e+Math.round(100*a.amount),0)/100,x=void 0!==e.data.penalty100Percent&&""!==e.data.penalty100Percent&&(e.data.penalty100Boundary==="От"?d>=Number(e.data.penalty100Days||100):d>Number(e.data.penalty100Days||100))?Math.round(Number(e.data.price)*Number(e.data.penalty100Percent))/100:null,{tiers:c,maxDays:d,total:p,needsMode:m,buyback:x,anchor:r.sort((e,a)=>a.days-e.days)[0]?.p}),f=null===b.total?0:Math.max(0,Math.round((b.total-t)*100))/100;return(0,n.jsxs)("section",{className:"uw-section",children:[(0,n.jsxs)("div",{className:"uw-heading",children:[(0,n.jsx)("h2",{children:"Правила штрафов"}),(0,n.jsx)("button",{type:"button",className:"record-link",onClick:i,children:"Изменить условия"})]}),(0,n.jsxs)("p",{children:["Порядок ступеней: ",e.data.penaltyTierMode||"Не указан"]}),b.tiers.map(e=>(0,n.jsxs)("p",{children:[(0,n.jsxs)("b",{children:[e.inclusive?"От ":"Свыше ",e.days," дней:"]})," ",e.configured?`${e.percent}% \xb7 ${e.base.toLowerCase()}`:"Условия не заполнены",e.configured&&e.eligible&&calculationSupported?` \xb7 расчёт ${g(e.amount)} USD`:""]},e.days)),(0,n.jsxs)("p",{children:[(0,n.jsx)("b",{children:"Свыше 100 дней, при расторжении договора:"})," ",void 0!==e.data.penalty100Percent&&""!==e.data.penalty100Percent?`${e.data.penalty100Percent}% от суммы договора`:"Условия не заполнены",null!==b.buyback?` \xb7 возможное удержание ${g(b.buyback)} USD`:""]}),(0,n.jsxs)("p",{className:"uw-note",children:["Удержание при расторжении не является штрафом к оплате и не начисляется автоматически. Расчёт на ",j,": по точным срокам с учётом согласованных переносов; для базы \xabпросроченная сумма\xbb берётся текущий непогашенный остаток платежей, достигших соответствующего срока. От стоимости объекта — один расчёт на сделку."]}),!calculationSupported?(0,n.jsx)("p",{className:"uw-note",children:"В договоре предусмотрено начисление "+e.data.penaltyAccrualPeriod.toLowerCase()+". Разовый расчёт не применяется; используйте условия договора для проверки начисления."}):b.needsMode?(0,n.jsx)("p",{className:"form-error",children:"Выберите: штраф за 60 дней заменяет предыдущий или суммируется с ним."}):null!==b.total&&b.total>0?(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)("p",{children:["Расчёт по правилам: ",(0,n.jsxs)("b",{children:[g(b.total)," USD"]}),". Уже внесено начислений: ",g(t)," USD."]}),f>0&&b.anchor&&(0,n.jsxs)("button",{type:"button",className:"record-link",onClick:()=>s({deal:e.id,purpose:"Штраф",penaltyFor:b.anchor.id,amount:f,name:`Штраф по договору \xb7 ${j}`,rule:"Дата",month:j.slice(0,7),penaltyBasis:`Расчёт на ${j}. ${b.tiers.filter(e=>e.configured&&e.eligible).map(e=>`Свыше ${e.days} дней: ${e.percent}% от \xab${e.base}\xbb, база ${e.baseAmount} USD`).join("; ")}. Порядок: ${e.data.penaltyTierMode}. Расчёт ${b.total} USD; ранее начислено ${t} USD; дополнительное начисление ${f} USD.`}),children:["Проверить и начислить ",g(f)," USD →"]})]}):(0,n.jsx)("p",{className:"uw-note",children:"Нет суммы к начислению по заполненным условиям и точным срокам."})]})}function aT({deal:e,rows:a,compact=false,onEdit}){var t;let s,i=(t=e.id,s=new Set(a.filter(e=>"payment"===e.kind&&e.data.deal===t&&"Бронь"===S(e)).map(e=>e.id)),{received:a.filter(e=>"receipt"===e.kind&&s.has(String(e.data.payment))&&"Подтверждено"===e.data.status&&(!e.data.method||"Деньги"===e.data.method)).reduce((e,a)=>e+Math.round(100*budgetAmount(a)),0)/100});if(compact){let known=e.data.bookingAmount!==undefined&&e.data.bookingAmount!==""&&e.data.bookingAmount!==null,amount=known?Number(e.data.bookingAmount):null,fully=i.received>0&&(!known||amount<=i.received);return n.jsxs("p",{className:"uw-booking-compact",style:{margin:"16px 0 12px",display:"flex",alignItems:"center",flexWrap:"wrap",gap:4,padding:"10px 12px",background:"#f4f7fc",borderRadius:8,fontSize:14,lineHeight:1.5},children:[n.jsx("strong",{children:fully?"Бронирование: получено полностью —":i.received>0?"Бронирование: получено —":"Бронирование: нет сведений"}),i.received>0?g(i.received)+" USD":null,onEdit&&n.jsx(F,{type:"button",variant:"ghost",size:"icon",style:{marginLeft:"auto",width:28,height:28},"aria-label":"Редактировать бронирование",title:"Редактировать бронирование",onClick:onEdit,children:n.jsx(D.A,{size:16})})]})}return(0,n.jsxs)("section",{className:"uw-section unit-budget",children:[(0,n.jsx)("h3",{children:"Бронирование"}),(0,n.jsxs)("dl",{className:"uw-info",children:[(0,n.jsxs)("div",{children:[(0,n.jsx)("dt",{children:"Сумма брони по договору"}),(0,n.jsx)("dd",{children:void 0!==e.data.bookingAmount&&""!==e.data.bookingAmount?`${g(Number(e.data.bookingAmount))} USD`:"Не указана"})]}),(0,n.jsxs)("div",{children:[(0,n.jsx)("dt",{children:"Получено за бронь"}),(0,n.jsxs)("dd",{children:[g(i.received)," USD"]})]}),(0,n.jsxs)("div",{children:[(0,n.jsx)("dt",{children:"Возвратность"}),(0,n.jsx)("dd",{children:e.data.bookingRefundability||"Не указана"})]}),(0,n.jsxs)("div",{children:[(0,n.jsx)("dt",{children:"Договор бронирования"}),(0,n.jsx)("dd",{children:(0,n.jsx)(V,{value:e.data.bookingDocument||"Не указан"})})]}),(0,n.jsxs)("div",{children:[(0,n.jsx)("dt",{children:"Условия возврата / удержания"}),(0,n.jsx)("dd",{children:(0,n.jsx)(V,{value:e.data.bookingTerms||"Не указаны"})})]})]}),(0,n.jsx)("p",{className:"uw-note",children:"Полученная бронь уже входит в денежные поступления по сделке. Сумма брони по договору сама по себе не создаёт оплату."})]})}t(4223),t(8893),t(907);let a$={stage:["name","number","plannedPeriodText","plannedDate","month","status","completedDate","notes"],unit:["name","type","bedrooms","floor","area","landArea","buildingArea","livingArea","price","status","masterPlanUrl","tenureType","leaseholdYears","positionX","positionY"],client:["communicationLanguage","name","type","phone","email","manager","firstName","lastName","address","citizenship","passportNumber","birthDate"],agency:["name","phone","email"],agent:["name","agency","phone","email"],deal:["saleType","sellerClient","individualTerms","pbgRefundStatus","pbgRefundTrigger","pbgRefundTerms","paymentScheduleMode","guaranteedIncomeStatus","guaranteedIncomeRate","guaranteedIncomeDuration","contractLeaseholdYears","contractLeaseholdEnd","contractExtensionTerms","penalty30Percent","penalty30Base","penalty60Percent","penalty60Base","penalty100Percent","penaltyTierMode","bookingAmount","bookingRefundability","bookingDocument","bookingTerms","name","client","agency","agent","price","status","signatureDate","coBuyerNames","constructionTerms","constructionAddendum","penaltyTerms","guaranteedIncomeTerms","contractDocument","documentFolder","constructionDeadline","gracePeriod"],payment:["penaltyFor","penaltyBasis","noticeReceivedDate","noticeReceiptReference","dueDate","rescheduledDate","rescheduleReason","purpose","name","amount","rule","month","stage","offset","status"],receipt:["resaleDeal","name","payment","method","amount","date","status"]},a_={stage:"Этап строительства",unit:"Основная информация",client:"Клиент и контакты",agency:"Агентство",agent:"Агент",deal:"Условия сделки",payment:"Платёж по договору",receipt:"Поступление"},aM={unit:[["Характеристики",["name","type","status","area","bedrooms","floor","price"]],["Площади и передача",["landArea","buildingArea","livingArea","deliveryDetails"]],["Владение и планировка",["tenureType","leaseholdYears","masterPlanUrl"]],["Расположение в шахматке",["positionX","positionY"]]],client:[["Клиент",["name","type","firstName","lastName"]],["Контакты и сопровождение",["communicationLanguage","phone","email","manager","address"]],["Личные данные",["citizenship","passportNumber","birthDate"]]],deal:[["Индивидуальные условия",["individualTerms"]],["Возврат при неполучении PBG",["pbgRefundStatus","pbgRefundTrigger","pbgRefundTerms"]],["Штрафы и обратный выкуп",["penalty30Percent","penalty30Base","penalty60Percent","penalty60Base","penaltyTierMode","penalty100Percent","penaltyTerms"]],["Бронирование",["bookingAmount","bookingRefundability","bookingDocument","bookingTerms"]],["Договор и покупатели",["name","saleType","sellerClient","client","coBuyerNames","price","status","signatureDate"]],["Канал продажи",["agency","agent"]],["Документы",["contractDocument","documentFolder"]],["График и строительство",["paymentScheduleMode","constructionDeadline","gracePeriod","constructionTerms","constructionAddendum"]],["Гарантированная доходность",["guaranteedIncomeStatus","guaranteedIncomeRate","guaranteedIncomeDuration","guaranteedIncomeTerms"]],["Лизхолд по договору",["contractLeaseholdYears","contractLeaseholdEnd","contractExtensionTerms"]]],payment:[["Платёж",["purpose","name","amount"]],["Штраф",["penaltyFor","penaltyBasis"]],["Точные сроки и перенос",["noticeReceivedDate","noticeReceiptReference","dueDate","rescheduledDate","rescheduleReason"]],["Срок и состояние",["rule","month","stage","offset","status"]]],receipt:[["Поступление или зачёт",["resaleDeal","name","payment","method","amount","date","status"]]]},aL=[["Индивидуальные условия",["individualTerms"]],["Бронирование",["bookingAmount","bookingRefundability","bookingDocument","bookingTerms"]],["Документы",["contractDocument","documentFolder"]],["График строительства",["paymentScheduleMode","constructionDeadline","gracePeriod","constructionTerms","constructionAddendum"]],["Гарантированная доходность",["guaranteedIncomeStatus","guaranteedIncomeRate","guaranteedIncomeDuration","guaranteedIncomeTerms"]],["Лизхолд по договору",["contractLeaseholdYears","contractLeaseholdEnd","contractExtensionTerms"]],["Штрафы для клиента",["penalty30Percent","penalty60Percent","penalty100Percent"]],["Штрафы компании",["penaltyTerms"]]];function DealParticipantsHistory({unit,rows,onEdit,onTerms,onAdd}){
let deals=rows.filter(r=>r.kind==="deal"&&r.data.unit===unit.id),lookup=id=>rows.find(r=>r.id===id)?.data.name||"Не указано";
let pending=deals.slice().sort((a,b)=>String(a.data.signatureDate||a.created||"").localeCompare(String(b.data.signatureDate||b.created||""))),ordered=[],lastClient="";
while(pending.length){let index=pending.findIndex(r=>lastClient?r.data.sellerClient===lastClient:r.data.saleType==="Продажа компании");if(index<0)index=0;let row=pending.splice(index,1)[0];ordered.push(row);lastClient=row.data.client}
const saleHistory=unitSaleChain(deals);
let active=ak(rows,unit.id).deal,opened=active?.id||ordered.filter(r=>r.data.status!=="Черновик"&&r.data.status!=="Расторгнута").at(-1)?.id||ordered.at(-1)?.id;
return (0,n.jsxs)("section",{className:"uw-section",children:[(0,n.jsxs)("div",{className:"uw-heading",children:[(0,n.jsx)("h2",{children:"История сделок и участников"})]}),saleHistory.chain.length>0&&n.jsxs("details",{className:"project-finance-detail",children:[n.jsx("summary",{children:"Перепродажа · разница цен сделок"}),n.jsx(ProjectResaleTable,{rows,items:saleHistory.chain.map(item=>({...item,unit,primary:saleHistory.primary}))})]}),...ordered.map((deal,index)=>(0,n.jsxs)(ordered.length===1?"div":"details",{open:deal.id===opened,style:{position:"relative",border:"1px solid #d8e2ef",borderRadius:"12px",padding:"16px",marginTop:"14px"},children:[(0,n.jsxs)(ordered.length===1?"div":"summary",{style:{cursor:ordered.length===1?"default":"pointer",fontWeight:600,paddingRight:"44px"},children:["Сделка ",deal.data.saleType==="Перепродажа инвестора"?lookup(deal.data.sellerClient):unitCompanyName(rows,unit)||lookup(deal.data.sellerClient)," с клиентом ",lookup(deal.data.client),(0,n.jsx)("span",{style:{display:"block",fontWeight:400,marginTop:"6px",color:"#64748b"},children:[deal.data.signatureDate?String(deal.data.signatureDate).split("-").reverse().join("."):"Дата не указана", " · ",deal.data.status," · ",g(Number(deal.data.price||0))," USD"]})]}),(0,n.jsx)("dl",{className:"uw-info",style:{marginTop:"18px"},children:[["Со-покупатели",coBuyerDisplay(deal.data.coBuyerNames)],["Название договора",deal.data.name],["Статус",deal.data.status],["Подписан",deal.data.signatureDate?String(deal.data.signatureDate).split("-").reverse().join("."):"Не указано"],["Цена заключённой сделки",g(Number(deal.data.price||0))+" USD"],["Поступления",aD(rows,deal)],["Агентство",lookup(deal.data.agency)],["Агент",lookup(deal.data.agent)],["Договор — документ",deal.data.contractDocument]].filter(([label])=>label!=="Агент"||!s(rows,deal.data.agency)).map(([label,value])=>(0,n.jsxs)("div",{style:{gridColumn:["Договор — документ","Папка документов"].includes(label)?"1 / -1":void 0},children:[(0,n.jsx)("dt",{children:label}),(0,n.jsx)("dd",{children:label==="Поступления"?[g(financierDealCash(rows,deal)??value.cash)+" USD ",n.jsx("small",{children:financierDealReceiptLabel(financierDealCash(rows,deal))}),n.jsx(UnitSettlementBadge,{deal,totals:value})]:label==="Договор — документ"?clientSearchDealLink(deal,verifiedDocumentRefs(rows,deal)):(0,n.jsx)(V,{value:value||"Не указано"})})]},label))}),(0,n.jsxs)("div",{style:{display:"flex",gap:"10px",flexWrap:"wrap",marginTop:"16px"},children:[(0,n.jsx)(F,{variant:"ghost",size:"icon",style:{position:"absolute",top:"12px",right:"12px"},"aria-label":"Редактировать договор",title:"Редактировать договор",onClick:()=>onEdit(deal),children:(0,n.jsx)(D.A,{size:18})}),(0,n.jsx)(F,{variant:"outline",onClick:()=>onTerms(deal),children:"Условия договора"})]})]},deal.id)),!deals.length&&(0,n.jsx)("p",{children:"Договоров пока нет. Добавьте первого участника и заполните договор."})]})}
function companyPenaltyText(value){if(/^\s*(?:\d{2}\.\d{2}\.\d{4}|\d{4}-\d{2}-\d{2})\s*$/.test(String(value||"")))return "Нет сведений — требуется проверка";let text=String(value||""),marker=text.indexOf("Неустойка девелопера за просрочку строительства:");if(marker>=0)text=text.slice(marker+"Неустойка девелопера за просрочку строительства:".length);else if(/Дополнение из Excel|(?:30|40|60|70|100)\s*(?:дн|day)|late payment|простроченн|просроченн/i.test(text))return "Не указано";return text.replace(/\s*\(п\.\s*[\d.]+\)/g,"").replace(/\s*по п\.\s*[\d.]+/g,"").replace(/^\s*п\.\s*[\d.]+\s*/g,"").trim()||"Не указано"}
function penaltyThresholdText(deal,key,rows){let slot=key.match(/penalty(30|60|100)/)?.[1]||"30",days=Number(deal.data["penalty"+slot+"Days"]||slot),unit=rows.find(r=>r.kind==="unit"&&r.id===deal.data.unit),known=deal.data["penalty"+slot+"Boundary"]||(effectiveUnitProject(rows,unit)?.data.name==="LOYO Villas"?"Свыше":"Просрочка");return known+" "+days+" дней"+(slot!=="100"?" — штраф":"")}
function DealTermsHistory({unit,rows,onEdit}){let pending=rows.filter(r=>r.kind==="deal"&&r.data.unit===unit.id).sort((a,b)=>String(a.data.signatureDate||a.created||"").localeCompare(String(b.data.signatureDate||b.created||""))),ordered=[],last="";while(pending.length){let i=pending.findIndex(r=>last?r.data.sellerClient===last:r.data.saleType==="Продажа компании");if(i<0)i=0;let r=pending.splice(i,1)[0];ordered.push(r);last=r.data.client}let active=ak(rows,unit.id).deal?.id||ordered.at(-1)?.id,name=id=>rows.find(r=>r.id===id)?.data.name||"Не указано";return(0,n.jsxs)("section",{className:"uw-section",children:[(0,n.jsx)("h2",{children:"Условия и документы по договорам"}),...ordered.map((deal,index)=>(0,n.jsxs)(ordered.length===1?"div":"details",{open:deal.id===active,style:{border:"1px solid #d8e2ef",borderRadius:"12px",padding:"16px",marginTop:"14px"},children:[(0,n.jsxs)(ordered.length===1?"div":"summary",{style:{cursor:ordered.length===1?"default":"pointer",fontWeight:600},children:[String(index+1)+". ",deal.data.saleType==="Перепродажа инвестора"?"Перепродажа":deal.data.saleType==="Продажа компании"||index===0?"Первичная продажа":"Сделка",(0,n.jsx)("span",{style:{display:"block",fontWeight:400,marginTop:"6px",color:"#64748b"},children:[deal.data.saleType==="Продажа компании"?(unitCompanyName(rows,unit)||"Компания"):name(deal.data.sellerClient)," → ",name(deal.data.client)," · ",deal.data.status]})]}),(0,n.jsxs)("div",{className:"uw-heading",style:{marginTop:"18px"},children:[(0,n.jsxs)("div",{children:[(0,n.jsx)("h3",{children:"Условия клиентского договора"}),(0,n.jsx)("p",{children:"Номер договора: "+(deal.data.name||"Не указан")})]}),(0,n.jsx)(F,{variant:"ghost",size:"icon","aria-label":"Редактировать условия договора",title:"Редактировать условия договора",onClick:()=>onEdit(deal),children:(0,n.jsx)(D.A,{size:18})})]}),...aL.map(([title,fields])=>(0,n.jsxs)("section",{style:{borderTop:"1px solid #e2e8f0",paddingTop:"16px",marginTop:"16px"},children:[(0,n.jsx)("h3",{children:title}),(0,n.jsx)("dl",{className:"uw-info",children:(title==="Штрафы для клиента"&&String(deal.data.penaltyTerms||"").includes("При просрочке >100")?[...fields,"clientDefaultDetails"]:title==="Штрафы для клиента"&&String(deal.data.penaltyTerms||"").trim()?[...fields,"legacyPenaltyDetails"]:fields).filter(key=>key!=="documentFolder").slice().sort((x,y)=>["legacyPenaltyDetails","clientDefaultDetails","individualTerms","penaltyTerms","bookingTerms","constructionTerms","guaranteedIncomeTerms","contractExtensionTerms"].includes(x)-["legacyPenaltyDetails","clientDefaultDetails","individualTerms","penaltyTerms","bookingTerms","constructionTerms","guaranteedIncomeTerms","contractExtensionTerms"].includes(y)).map(key=>(0,n.jsxs)("div",{style:["legacyPenaltyDetails","clientDefaultDetails","individualTerms","penaltyTerms","bookingTerms","constructionTerms","guaranteedIncomeTerms","contractExtensionTerms"].includes(key)?{gridColumn:"1 / -1"}:void 0,children:[(0,n.jsx)("dt",{children:key==="legacyPenaltyDetails"?"Условия штрафов по договору":["penalty30Percent","penalty60Percent","penalty100Percent"].includes(key)?penaltyThresholdText(deal,key,rows):key==="clientDefaultDetails"?"Условия штрафов по договору":key==="penaltyTerms"?"За задержку строительства":af.deal.find(f=>f.key===key)?.label||key}),(0,n.jsx)("dd",{style:{fontSize:14,lineHeight:1.5,whiteSpace:"pre-line",overflowWrap:"anywhere"},children:(0,n.jsx)(V,{value:key==="legacyPenaltyDetails"?(/^[\s\d.\-]+$/.test(String(deal.data.penaltyTerms))?"Нет сведений — требуется проверка":String(deal.data.penaltyTerms).split(/Неустойка девелопера за просрочку строительства:|Штрафы компании:|Неустойка компании:/i)[0].trim()):["penalty30Percent","penalty60Percent","penalty100Percent"].includes(key)?(deal.data[key]!==undefined&&deal.data[key]!==""&&deal.data[key]!==null?g(Number(deal.data[key]))+"%"+(key!=="penalty100Percent"&&deal.data.penaltyAccrualPeriod&&deal.data.penaltyAccrualPeriod!=="Разово"?" "+deal.data.penaltyAccrualPeriod.toLowerCase():""):key==="penalty100Percent"&&/удерж[а-яё]*\s+все\s+ранее\s+внес[её]нные\s+платежи/i.test(String(deal.data.penaltyTerms||"")+" "+String(deal.data.individualTerms||""))?"Все внесённые платежи":"Не указано"):key==="clientDefaultDetails"?String(deal.data.penaltyTerms).split("Неустойка девелопера за просрочку строительства:")[0].trim():key==="penaltyTerms"?companyPenaltyText(deal.data[key]):deal.data[key]===0?"0":deal.data[key]||"Не указано"})})]},key))})]},title))]},deal.id)),!ordered.length&&(0,n.jsx)("p",{children:"Договоров пока нет. Клиента можно добавить в разделе «Клиент»."})]})}
function UnitPenaltyLedger({unit,rows,onEdit,onReceipt,onAdd,dealId}){
 const deals=rows.filter(r=>r.kind==="deal"&&r.data.unit===unit.id&&(!dealId||r.id===dealId)&&aD(rows,r).penaltyAccrued>0);
 if(!deals.length)return null;
 const name=id=>rows.find(r=>r.id===id)?.data.name||"Не указано";
 const render=(tag,props,...children)=>n.jsxs(tag,{...props,children});
 return render("section",{className:"uw-section"},render("h2",{},"Штрафы по договорам"),...deals.map(deal=>{
 const totals=aD(rows,deal),penalties=totals.payments.filter(p=>p.data.purpose==="Штраф");
 const single=unifiedWorkbenchUnit(unit,rows)&&deals.length===1;
 return render(single?"div":"details",{key:deal.id,open:penalties.some(p=>budgetAmount(p)>0),style:{border:"1px solid #e2e8f0",borderRadius:"12px",padding:"16px",marginTop:"12px"}},
 render(single?"div":"summary",{style:{cursor:single?"default":"pointer",fontWeight:700}},name(deal.data.client)+" · "+deal.data.name,render("span",{style:{display:"block",fontWeight:400,marginTop:"6px"}},penalties.length?"Начислено: "+g(totals.penaltyAccrued)+" USD · Оплачено: "+g(totals.penaltyCash)+" USD · Остаток: "+g(totals.penaltyRemaining)+" USD":"Штрафы не начислены")),
 render("div",{style:{marginTop:"16px"}},render("button",{type:"button",className:"record-link",onClick:()=>onAdd(deal)},"Добавить штраф"),
 totals.penaltyCredits>0&&render("p",{},"Зачтено / прощено: "+g(totals.penaltyCredits)+" USD"),
 penalties.length?render("div",{className:"uw-table"},render("table",{},render("thead",{},render("tr",{},...["Штраф","Начислено, USD","Оплачено, USD","Остаток, USD","Срок штрафа","Основание начисления","Действия"].map(t=>render("th",{key:t},t)))),render("tbody",{},...penalties.map(p=>render("tr",{key:p.id},render("td",{},p.data.name),render("td",{},g(budgetAmount(p))),render("td",{},g(b(rows,p.id))),render("td",{},g(y(rows,p))),render("td",{},v(rows,p)||w(N(rows,p))||"—"),render("td",{},p.data.penaltyBasis||name(p.data.penaltyFor)),render("td",{},render("button",{type:"button",className:"record-link",onClick:()=>onEdit(p)},"Редактировать"),y(rows,p)>0&&render("button",{type:"button",className:"record-link",onClick:()=>onReceipt(p)},"Записать оплату"))))))):render("p",{className:"uw-note"},"Начислений по этому договору пока нет.")));
 }));
}
function effectiveUnitProject(rows,unit){let projectId=unit?.data.project||rows.find(r=>r.kind==="block"&&r.id===unit?.data.block)?.data.project;return rows.find(r=>r.kind==="project"&&r.id===projectId)}
function unitCompanyName(rows,unit){const clean=value=>{value=String(value||" ").trim();return /^(?:не заполнено|не указано|компания|—|-)$/i.test(value)?"":value};const noted=deal=>clean(String(deal?.data.notes||"").match(/(?:^|\n)\s*Юридическое лицо продавца:[ \t]*([^\r\n]+)/i)?.[1]);const companyName=id=>clean(rows.find(r=>r.kind==="client"&&r.id===id&&r.data.type==="Компания")?.data.name);let primary=firstUnitSale(rows,unit.id).deal,value=noted(primary);if(value)return value;let eligible=rows.filter(r=>r.kind==="deal"&&r.data.unit===unit.id&&["Действует","Завершена"].includes(r.data.status));let annotated=eligible.filter(r=>r.data.saleType==="Продажа компании"||!r.data.saleType).slice().sort((a,b)=>String(a.data.signatureDate||a.created||"").localeCompare(String(b.data.signatureDate||b.created||"")));for(const deal of annotated){value=noted(deal);if(value)return value}value=companyName(primary?.data.sellerClient);if(value)return value;let linked=new Set(eligible.map(r=>companyName(r.data.sellerClient)).filter(Boolean));if(linked.size===1)return [...linked][0];return clean(effectiveUnitProject(rows,unit)?.data.legalEntity)}
function unitClientChain(rows,unit){let pending=rows.filter(r=>r.kind==="deal"&&r.data.unit===unit.id&&r.data.status!=="Черновик"&&r.data.status!=="Расторгнута").sort((a,b)=>String(a.data.signatureDate||a.created||"").localeCompare(String(b.data.signatureDate||b.created||""))),parts=[unitCompanyName(rows,unit)||"—"],last="",seen=new Set;while(pending.length){let i=pending.findIndex(r=>last?r.data.sellerClient===last:r.data.saleType==="Продажа компании");if(i<0)i=0;let deal=pending.splice(i,1)[0],id=deal.data.client;if(id&&!seen.has(id)){parts.push(String(rows.find(r=>r.kind==="client"&&r.id===id)?.data.name||"—"));seen.add(id)}last=id}return parts.join(" → ")}
function ClientContactsHistory({unit,rows,onEdit,onAssign,onAdd,initialDeal}){let pending=rows.filter(r=>r.kind==="deal"&&r.data.unit===unit.id).sort((a,b)=>String(a.data.signatureDate||a.created||"").localeCompare(String(b.data.signatureDate||b.created||""))),ordered=[],last="";while(pending.length){let i=pending.findIndex(r=>last?r.data.sellerClient===last:r.data.saleType==="Продажа компании");if(i<0)i=0;let row=pending.splice(i,1)[0];ordered.push(row);last=row.data.client}let display=value=>{let text=String(value??"").trim();return !text||/^(?:не указано|не указан|не указана|не указаны|—|-)$/i.test(text)?"—":text};return(0,n.jsxs)("section",{className:"uw-section",children:[(0,n.jsx)("h2",{children:"Клиенты и контакты"}),...ordered.map((deal,index)=>{let client=rows.find(r=>r.kind==="client"&&r.id===deal.data.client),data=client?.data||{},date=/^\d{4}-\d{2}-\d{2}$/.test(String(data.birthDate||""))?String(data.birthDate).split("-").reverse().join("."):data.birthDate;return(0,n.jsxs)(ordered.length===1?"div":"details",{open:deal.id===(initialDeal||ak(rows,unit.id).deal?.id||ordered.filter(r=>r.data.status!=="Черновик"&&r.data.status!=="Расторгнута").at(-1)?.id||ordered.at(-1)?.id),style:{position:"relative",border:"1px solid #d8e2ef",borderRadius:"12px",padding:"16px",marginTop:"14px"},children:[(0,n.jsxs)(ordered.length===1?"div":"summary",{style:{cursor:ordered.length===1?"default":"pointer",fontWeight:600,paddingRight:"44px"},children:[String(index+1)+". ",deal.data.saleType==="Перепродажа инвестора"?"Перепродажа":deal.data.saleType==="Продажа компании"||index===0?"Первичная продажа":"Сделка",(0,n.jsx)("span",{style:{display:"block",fontWeight:400,marginTop:"6px",color:"#64748b"},children:display(data.name)})]}),(0,n.jsx)("dl",{className:"uw-info",style:{marginTop:"18px"},children:[["Клиент",data.name],["Тип клиента",data.type],["Менеджер",data.manager],["Телефон",data.phone],["Email",data.email],["Язык общения",data.communicationLanguage],["Гражданство",data.citizenship],["Дата рождения",date],["Номер паспорта",data.passportNumber],["Адрес",data.address],["Со-покупатели",deal.data.coBuyerNames]].map(([label,value])=>(0,n.jsxs)("div",{style:{gridColumn:["Адрес","Со-покупатели"].includes(label)?"1 / -1":void 0},children:[(0,n.jsx)("dt",{children:label}),(0,n.jsx)("dd",{style:{overflowWrap:"anywhere",whiteSpace:"pre-wrap"},children:(0,n.jsx)(V,{value:display(value)})})]},label))}),(0,n.jsx)(F,{variant:client?"ghost":"outline",size:client?"icon":void 0,style:client?{position:"absolute",top:"12px",right:"12px"}:void 0,title:client?"Редактировать клиента":"Указать покупателя","aria-label":client?"Редактировать клиента":"Указать покупателя",onClick:()=>client?onEdit(client):onAssign(deal),children:client?(0,n.jsx)(D.A,{size:18}):"Указать покупателя"})]},deal.id)}),(0,n.jsx)(F,{variant:"outline",style:{marginTop:"18px"},onClick:()=>onAdd(ordered.at(-1)),children:"Добавить клиента"})]})}function unifiedWorkbenchUnit(unit){return !!unit?.data}

function aF({unit:e,rows:a,onClose:t,onSaved:i,onEditCompany,onBack,initialClientDeal}){let penaltyPilot=unifiedWorkbenchUnit(e,a);let l=a.filter(a=>"deal"===a.kind&&a.data.unit===e.id),[r,d]=(0,C.useState)(initialClientDeal||aN(a,e.id).deal?.id||ak(a,e.id).deal?.id||l[0]?.id||""),c=l.find(e=>e.id===r),[o,u]=(0,C.useState)(initialClientDeal?"client":"overview"),[m,h]=(0,C.useState)(null),[p,x]=(0,C.useState)(!1),[j,A]=(0,C.useState)(""),[U,z]=(0,C.useState)(""),[T,$]=(0,C.useState)(!1),[_,M]=(0,C.useState)(null),L=e=>a.find(a=>a.id===e),R=e=>String(L(e)?.data.name||"Не указано"),E=c?aD(a,c):null;function renderClientPayments(deal,compact=false){let c=deal,E=aD(a,deal);const open=(...args)=>{d(c.id);J(...args)};return (0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(aT,{deal:c,rows:a,compact,onEdit:()=>{d(c.id);J("deal",c);h({kind:"deal",row:c,data:{...ay("deal"),...c.data},scope:"booking"})}}),(0,n.jsxs)("section",{className:"uw-section",children:[(0,n.jsxs)("div",{className:"uw-heading",children:[(0,n.jsx)("h2",{children:compact?"График платежей":"График платежей и начисленные штрафы"}),(0,n.jsx)(F,{variant:"outline",onClick:()=>open("payment",void 0,{deal:c.id,rule:"По этапам строительства"===c.data.paymentScheduleMode?"Этап":"Дата"}),children:"Добавить платёж"}),compact&&(0,n.jsx)(F,{variant:"ghost",onClick:()=>open("payment",void 0,{deal:c.id,purpose:"Штраф",rule:"Дата",name:"Штраф по договору · "+c.data.name}),children:"Начислить штраф"})]}),!compact&&(0,n.jsxs)("p",{className:"uw-note",children:["График договора: ",c?.data.paymentScheduleMode||"Не указан",". Платёж по этапу становится обязательным только после его фактического завершения; плановый месяц не создаёт просрочку. Даты фактических поступлений — ниже. Для контроля просрочки укажите точную дату и согласованный перенос, если он есть. Штраф начисляется по условиям договора отдельной записью."]}),(0,n.jsx)("div",{className:"uw-table",children:(0,n.jsxs)("table",{children:[(0,n.jsx)("thead",{children:(0,n.jsxs)("tr",{children:[(0,n.jsx)("th",{children:"Платёж"}),(0,n.jsx)("th",{children:"Срок"}),(0,n.jsx)("th",{children:"Сумма"}),compact&&(0,n.jsx)("th",{children:"Получено, USD"}),(0,n.jsx)("th",{children:"Остаток"}),(0,n.jsx)("th",{children:"Действие"})]})}),(0,n.jsx)("tbody",{children:E.payments.filter(e=>!compact||e.data.purpose!=="Штраф").map(e=>{var t;let s;return(0,n.jsxs)("tr",{children:[(0,n.jsxs)("td",{children:[(0,n.jsx)("button",{onClick:()=>open("payment",e),children:e.data.name}),"Не указан"!==S(e)&&(0,n.jsx)("small",{children:S(e)})]}),(0,n.jsxs)("td",{children:[handoverPaymentArrangement(a,e)?handoverPaymentLabel+" · устная договорённость":"Этап"!==e.data.rule||v(a,e)?v(a,e)||w(N(a,e)):e.data.noticePeriodDays===30?"Ожидает подтверждения получения уведомления · 30 дней":"Ожидает завершения этапа","Этап"===e.data.rule&&(0,n.jsx)("small",{children:R(e.data.stage)}),e.data.rescheduledDate&&(0,n.jsxs)("small",{children:["Перенос: ",(0,n.jsx)(V,{value:e.data.rescheduleReason})]}),(t=new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Makassar"}),s=v(a,e),"Штраф"!==e.data.purpose&&y(a,e)>0&&""!==s&&s<t&&(0,n.jsx)("small",{className:"form-error",children:"Просрочен"}))]}),(0,n.jsx)("td",{children:g(budgetAmount(e))}),compact&&(0,n.jsx)("td",{children:g(b(a,e.id))}),(0,n.jsx)("td",{children:g(y(a,e))}),(0,n.jsx)("td",{children:(0,n.jsxs)("div",{className:"uw-payment-actions",children:["Штраф"!==e.data.purpose&&("Этап"!==e.data.rule||!!v(a,e))&&(0,n.jsx)(F,{variant:"outline",onClick:()=>open("payment",void 0,{deal:c.id,purpose:"Штраф",penaltyFor:e.id,name:`Штраф: ${e.data.name}`,rule:"Дата",month:new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Makassar"}).slice(0,7)}),children:"Начислить штраф"}),0===y(a,e)?(0,n.jsxs)("span",{className:"uw-settled",children:[(0,n.jsx)(eg.A,{size:16,"aria-hidden":"true"}),"Погашено"]}):(0,n.jsx)(F,{variant:"outline",onClick:()=>open("receipt",void 0,{payment:e.id,amount:y(a,e),name:`Оплата: ${e.data.name}`}),children:"Записать поступление"}),(0,n.jsx)(F,{variant:"outline",size:"icon","aria-label":`Редактировать платёж: ${e.data.name}`,title:"Редактировать платёж",onClick:()=>open("payment",e),children:(0,n.jsx)(D.A,{size:16,"aria-hidden":"true"})})]})})]},e.id)})})]})}),!E.payments.length&&(0,n.jsx)("p",{children:"Добавьте платёж по договору, затем внесите полученную оплату."})]}),(0,n.jsxs)("section",{className:"uw-section",children:[(0,n.jsx)("h2",{children:"История поступлений"}),(0,n.jsx)("div",{className:"uw-table",children:(0,n.jsxs)("table",{children:[(0,n.jsx)("thead",{children:(0,n.jsxs)("tr",{children:[(0,n.jsx)("th",{children:"Дата"}),(0,n.jsx)("th",{children:"Поступление"}),(0,n.jsx)("th",{children:"Способ"}),(0,n.jsx)("th",{children:"Сумма"}),(0,n.jsx)("th",{children:"Статус"})]})}),(0,n.jsx)("tbody",{children:[...E.receipts].sort((e,a)=>String(a.data.date).localeCompare(String(e.data.date))).map(e=>(0,n.jsxs)("tr",{children:[(0,n.jsx)("td",{children:e.data.date}),(0,n.jsxs)("td",{children:[(0,n.jsx)("button",{onClick:()=>open("receipt",e),children:e.data.name}),"Не указан"!==S(L(e.data.payment))&&(0,n.jsx)("small",{children:S(L(e.data.payment))})]}),(0,n.jsx)("td",{children:e.data.method||"Деньги"}),(0,n.jsx)("td",{children:g(budgetAmount(e))}),(0,n.jsx)("td",{children:e.data.status})]},e.id))})]})}),!E.receipts.length&&(0,n.jsx)("p",{children:"Поступлений пока нет."})]}),!compact&&(0,n.jsx)(UnitPenaltyLedger,{unit:e,rows:a,dealId:c.id,onEdit:row=>{d(row.data.deal);open("payment",row)},onReceipt:row=>{d(row.data.deal);open("receipt",void 0,{payment:row.id,amount:y(a,row),name:`Оплата штрафа: ${row.data.name}`})},onAdd:deal=>{d(deal.id);open("payment",void 0,{deal:deal.id,purpose:"Штраф",name:`Штраф по договору · ${deal.data.name}`,rule:"Дата"})}})]})}
function renderPaymentsHistory(){const deals=[...l].filter(r=>r.data.status!=="Черновик"&&r.data.status!=="Расторгнута").sort((a,b)=>{let ap=a.data.saleType==="Продажа компании",bp=b.data.saleType==="Продажа компании";return ap!==bp?(ap?-1:1):String(a.data.signatureDate||a.created||"").localeCompare(String(b.data.signatureDate||b.created||""))});return n.jsxs("section",{className:"uw-section",children:[n.jsx("h2",{children:"График платежей"}),...deals.map((deal,index)=>{let client=L(deal.data.client);return n.jsxs(deals.length===1?"div":"details",{className:"uw-client-payment-history",open:deals.length===1,style:{border:"1px solid #e2e8f0",borderRadius:12,padding:16,marginTop:16},children:[n.jsxs(deals.length===1?"div":"summary",{style:{cursor:deals.length===1?"default":"pointer",fontWeight:700},children:[`${index+1}. ${deal.data.saleType==="Перепродажа инвестора"?"Перепродажа":deal.data.saleType==="Продажа компании"||index===0?"Первичная продажа":"Сделка"}`,n.jsx("span",{style:{display:"block",fontWeight:400,marginTop:6},children:client?.data.name||"—"})]}),renderClientPayments(deal,true)]},deal.id)}),!deals.length&&n.jsx("p",{children:"Сделок пока нет."}),n.jsx(UnitPenaltyLedger,{unit:e,rows:[...a.filter(row=>row.kind!=="deal"),...deals],onEdit:row=>{d(row.data.deal);J("payment",row)},onReceipt:row=>{d(row.data.deal);J("receipt",void 0,{payment:row.id,amount:y(a,row),name:`Оплата штрафа: ${row.data.name}`})},onAdd:deal=>{d(deal.id);J("payment",void 0,{deal:deal.id,purpose:"Штраф",name:`Штраф по договору · ${deal.data.name}`,rule:"Дата"})}})]})}
function J(e,a,t={}){M(null),h({kind:e,row:a,data:a?{...ay(e),...a.data}:{...ay(e),...t}}),$(!1),A(""),z("")}function Z(){c&&(J("deal",c),h({kind:"deal",row:c,data:{...ay("deal"),...c.data},scope:"terms"}))}function W(){p||(!T||window.confirm("Закрыть без сохранения изменений в этом разделе?"))&&(h(_),$(!!_),M(null),A(""))}async function G(e){if(e.preventDefault(),m?.scope==="contact-create")return saveContactCard();if(m){x(!0),A("");try{let e=await (0,H.St)("/api/workspace",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({kind:m.kind,id:m.row?.id,version:m.row?.version,data:m.kind==="stage"?stageSaveData(m.data):m.data})}),a=await e.json();if(!e.ok)throw Error(a.error||"Не удалось сохранить");$(!1),h(null),z("Сохранено в базе.");let t=await i();if(!t)return void A("Запись сохранена, но обновить данные не удалось. Закройте окно и обновите страницу.");if(_&&!m.row){let e=t.find(e=>e.id===a.id&&e.kind===m.kind);e&&(h({..._,data:{..._.data,[m.kind]:e.id,..."agency"===m.kind?{agent:""}:{}}}),$(!0),M(null),z("Запись создана. Сохраните договор, чтобы закрепить выбор."))}if("deal"===m.kind&&!m.row){let e=t.find(e=>e.id===a.id&&"deal"===e.kind);e&&d(e.id)}}catch(e){A(e instanceof Error?e.message:"Ошибка сохранения")}finally{x(!1)}}}async function saveContactCard(){if(p||!m)return;x(!0);A("");let current=m;try{let latest=current.row?await i():null,stored=latest?.find(r=>r.id===current.row?.id);if(current.row&&!stored)throw Error("Не удалось обновить данные клиента. Повторите сохранение.");let data={...current.data};delete data.coBuyerNames;let response=await (0,H.St)("/api/workspace",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({kind:"client",id:stored?.id,version:stored?.version,data})}),result=await response.json();if(!response.ok)throw Error(result.error||"Не удалось сохранить клиента");current={...current,row:{id:result.id}};h(current);let linked=await i();if(!linked)throw Error("Клиент сохранён, но обновить базу не удалось. Повторите сохранение, чтобы привязать карточку к юниту.");let client=linked.find(r=>r.kind==="client"&&r.id===result.id);if(!client)throw Error("Не удалось проверить сохранение клиента.");current={...current,row:client};h(current);if(current.linkedDealId){let verified=linked.find(r=>r.kind==="deal"&&r.id===current.linkedDealId);if(!verified)throw Error("Не удалось проверить привязку клиента. Обновите данные.");d(verified.id);$(!1);h(null);z("Клиент добавлен.");u("client");return}let dealData={...current.nextDeal,client:client.id,name:`Юнит ${e.data.name} · ${client.data.name}`,coBuyerNames:current.data.coBuyerNames||"",signatureDate:"",price:0};let saved=await (0,H.St)("/api/workspace",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({kind:"deal",data:dealData})}),answer=await saved.json();if(!saved.ok)throw Error(answer.error||"Клиент сохранён, но привязка к юниту не сохранилась. Повторите сохранение.");current={...current,linkedDealId:answer.id};h(current);let finalRows=await i();if(!finalRows){$(!1);h(null);z("Клиент сохранён. Обновите данные, чтобы увидеть карточку.");return}if(!finalRows.some(r=>r.kind==="deal"&&r.id===answer.id&&r.data.client===client.id))throw Error("Клиент сохранён, но подтвердить привязку не удалось. Обновите данные.");d(answer.id);$(!1);h(null);z("Клиент добавлен.");u("client")}catch(error){A(error instanceof Error?error.message:"Ошибка сохранения")}finally{x(!1)}}let Q=L(ak(a,e.id).deal?.data.client||c?.data.client),ee=m?.kind==="payment"&&m.row?{...m.row,data:m.data}:null,ea=ee?y(a,ee):null,et=ee?b(a,ee.id)+f(a,ee.id):0,en=m?.kind==="receipt"&&m.row?.data.status==="Подтверждено",es=a.filter(e=>"transfer"===e.kind&&l.some(a=>a.id===e.data.from||a.id===e.data.to));return(0,n.jsx)(P,{open:!0,onOpenChange:e=>{!e&&(p||(!T&&!_||window.confirm("Закрыть окно без сохранения изменений в этом разделе?"))&&t())},children:(0,n.jsxs)(K,{className:"unit-workbench",style:{paddingTop:50},children:[(0,n.jsx)(UnitBackButton,{toolbar:true,onClick:()=>{if(!m&&!p)(onBack||t)();else if(window.confirm("Закрыть окно без сохранения изменений?"))(onBack||t)()}}),(unifiedWorkbenchUnit(e,a)?(0,n.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"16px",flexWrap:"wrap",paddingRight:"24px"},children:[(0,n.jsxs)(I,{children:[(0,n.jsxs)(Y,{children:[R(e.data.project||L(e.data.block)?.data.project)," \xb7 Юнит ",e.data.name]}),(0,n.jsxs)(B,{children:[e.data.type," \xb7 ",livingAreaDisplay(e)," \xb7 ",e.data.status]})]}),null]}):(0,n.jsxs)(I,{children:[(0,n.jsxs)(Y,{children:[R(e.data.project||L(e.data.block)?.data.project)," \xb7 Юнит ",e.data.name]}),(0,n.jsxs)(B,{children:[e.data.type," \xb7 ",livingAreaDisplay(e)," \xb7 ",e.data.status]})]})),(0,n.jsx)("nav",{className:"uw-tabs uw-entity-tabs","aria-label":"Разделы карточки",children:[["overview","Юнит","Параметры и мастер-план"],["client","Клиент","Контакты и личные данные"],["deal","Сделка","Договор и расчёты"]].map(([e,a,t])=>(0,n.jsxs)("button",{disabled:p,"aria-pressed":(m?"unit"===m.kind?"overview":"client"!==m.kind||_?"deal":"client":["payments","history","stages","terms"].includes(o)?"deal":o)===e,onClick:()=>{p||(!T&&!_||window.confirm("Перейти без сохранения изменений в этом разделе?"))&&(h(null),M(null),$(!1),A(""),u(e))},children:[(0,n.jsx)("strong",{children:a}),(0,n.jsx)("span",{children:t})]},e))}),(0,n.jsxs)("div",{className:"uw-body",children:[U&&(0,n.jsx)("p",{className:"uw-success",role:"status",children:U}),j&&(0,n.jsx)("p",{className:"form-error",role:"alert",children:j}),m?(0,n.jsxs)("form",{onSubmit:G,children:[(0,n.jsxs)("div",{className:"uw-heading",children:[(0,n.jsx)("h2",{children:m.scope==="booking"?"Бронирование · "+R(m.row.data.client):m.scope==="contact-create"?"Добавить клиента":"terms"===m.scope?"Условия клиентского договора":a_[m.kind]}),(0,n.jsx)(F,{type:"button",variant:"outline",disabled:p,onClick:W,children:_?"Назад к договору":"Назад к просмотру"})]}),"client"===m.kind&&m.scope!=="contact-create"&&(0,n.jsx)("p",{className:"uw-note",children:"Контакты обновятся в общей карточке клиента, в том числе для других его сделок."}),"deal"===m.kind&&(0,n.jsx)("p",{className:"uw-note",children:"Договор относится к этому юниту. Для перепродажи создайте отдельную сделку, сохранив предыдущую."}),en&&(0,n.jsx)("p",{className:"uw-note",children:"Поступление подтверждено. Для исправления отмените его с указанием причины и добавьте корректную запись."}),ee&&(0,n.jsxs)("div",{className:"uw-section",role:"status",children:[(0,n.jsx)("strong",{className:0===ea?"uw-settled":"",children:0===ea?"Погашено":et>0?"Частично погашено":"Не погашено"}),(0,n.jsxs)("p",{className:"uw-note",children:["Получено деньгами: ",g(b(a,ee.id))," USD \xb7 Зачёты и прощение: ",g(f(a,ee.id))," USD \xb7 Остаток: ",g(ea||0)," USD"]}),(0,n.jsx)("p",{className:"uw-note",children:"Состояние оплаты рассчитывается автоматически по подтверждённым поступлениям."})]}),(0,n.jsxs)("div",{className:"uw-form-groups",children:[(m.scope==="booking"?[["Бронирование",["bookingAmount"]]]:m.scope==="contact-create"?[["Клиент и контакты",["name","type","manager","phone","email","communicationLanguage","citizenship","birthDate","passportNumber","address","coBuyerNames"]]]:"terms"===m.scope?aL:"deal"===m.kind&&m.row?aM.deal.filter(([e])=>["Договор и покупатели","Канал продажи"].includes(e)):aM[m.kind]||[[a_[m.kind]||"Информация",a$[m.kind]||[]]]).map(([t,i])=>(0,n.jsxs)("fieldset",{disabled:p,className:"uw-section uw-fields",children:[(0,n.jsx)("legend",{children:t}),i.map(e=>m.scope==="contact-create"&&e==="coBuyerNames"?af.deal.find(a=>a.key===e):af[m.kind].find(a=>a.key===e)).filter(Boolean).map(field=>penaltyPilot&&m.kind==="payment"&&m.data.purpose==="Штраф"&&field.key==="dueDate"?{...field,label:"Срок штрафа"}:field).filter(e=>!("deal"===m.kind&&"agent"===e.key&&s(a,m.data.agency))).filter(e=>!["penaltyFor","penaltyBasis"].includes(e.key)||"Штраф"===m.data.purpose).filter(e=>"leaseholdYears"!==e.key||"Лизхолд"===m.data.tenureType).filter(e=>"payment"!==m.kind||"status"!==e.key||0!==ea).filter(e=>"payment"!==m.kind||(e.key==='noticeReceivedDate'||e.key==='noticeReceiptReference'?m.data.noticePeriodDays===30:m.data.noticePeriodDays===30? !['month','offset','dueDate','rule'].includes(e.key):m.data.rule==='Этап'?e.key!=='month':!['stage','offset'].includes(e.key))).map(t=>{let s,i=m.scope==="contact-create"&&t.key==="name"?"Клиент":m.scope==="contact-create"&&t.key==="manager"?"Менеджер":"coBuyerNames"===t.key?"Со-покупатели":"payment"===m.kind&&"status"===t.key?"Статус неоплаченного остатка":t.label,l=!!en&&"status"!==t.key,r=["signatureDate","birthDate","constructionDeadline"].includes(t.key)?"text":t.type,d=e=>{$(!0),h({...m,data:{...m.data,[t.key]:e,..."agency"===t.key?{agent:""}:{}}})};return(0,n.jsxs)("label",{className:"textarea"===r?"uw-wide":"",children:[(0,n.jsxs)("span",{children:[i,t.required?" *":""]}),t.ref||t.options?(0,n.jsxs)("select",{"aria-label":i,required:t.required,disabled:l,value:String(m.data[t.key]??""),onChange:e=>d(e.target.value),children:[(0,n.jsx)("option",{value:"",children:"Не указано"}),t.ref?(s=t.ref,a.filter(e=>e.kind===s).filter(e=>"agent"!==s||e.data.agency===m?.data.agency).filter(t=>"stage"!==s||k(a,t,e)).filter(e=>"payment"!==s||e.data.deal===c?.id)).filter(e=>"penaltyFor"!==t.key||e.id!==m.row?.id&&"Штраф"!==e.data.purpose).map(e=>(0,n.jsx)("option",{value:e.id,children:String(e.data.name)},e.id)):(en&&"status"===t.key?["Подтверждено","Отменено"]:t.options?.filter(Boolean)||[]).map(e=>(0,n.jsx)("option",{children:e},e))]}):"textarea"===r?(0,n.jsx)(O,{"aria-label":i,disabled:l,value:m.data[t.key]??"",onChange:e=>d(e.target.value)}):(0,n.jsx)(q,{"aria-label":i,required:t.required,disabled:l,type:r||"text",step:"number"===t.type?"any":void 0,min:"number"===t.type?0:void 0,value:m.data[t.key]??"",onChange:e=>d(e.target.value)}),(0,n.jsx)(X,{value:m.data[t.key]}),"deal"===m.kind&&["client","agency","agent"].includes(t.key)&&("client"!==t.key||!m.data.client)&&(0,n.jsxs)("button",{type:"button",className:"uw-inline-create",onClick:()=>{var e;return e=t.key,void(m&&(M(m),h({kind:e,data:{...ay(e),..."agent"===e?{agency:m.data.agency||""}:{}}}),$(!1),A("")))},children:["+ ","client"===t.key?"Создать клиента":"agency"===t.key?"Создать агентство":"Создать агента"]}),"leaseholdYears"===t.key&&(0,n.jsx)("small",{className:"uw-help",children:"Например: 25 + 25 — срок договора и возможное продление."})]},t.key)})]},t)),"receipt"===m.kind&&"Отменено"===m.data.status&&(0,n.jsxs)("label",{className:"uw-wide",children:[(0,n.jsx)("span",{children:"Причина отмены *"}),(0,n.jsx)(O,{required:!0,"aria-label":"Причина отмены",onChange:e=>{$(!0),h({...m,data:{...m.data,notes:[m.row?.data.notes,e.target.value].filter(Boolean).join("\nПричина отмены: ")}})}})]})]}),(0,n.jsxs)("div",{className:"uw-actions uw-save-bar",children:[(0,n.jsx)(F,{type:"button",variant:"outline",disabled:p,onClick:W,children:"Отмена"}),(0,n.jsx)(F,{disabled:p||!!en&&"Отменено"!==m.data.status,children:p?"Сохраняем…":`Сохранить ${"unit"===m.kind?"юнит":"client"===m.kind?"клиента":"deal"===m.kind?"договор":"payment"===m.kind?"платёж":"receipt"===m.kind?"поступление":"изменения"}`})]})]}):(0,n.jsxs)(n.Fragment,{children:[["deal","payments","history","stages","terms"].includes(o)&&(0,n.jsx)("nav",{className:"uw-tabs uw-subtabs","aria-label":"Разделы сделки",children:[["deal","Обзор сделки"],["terms","Условия и документы"],["payments","График платежей"],["stages","Этапы строительства"]].map(([e,a])=>(0,n.jsx)("button",{"aria-pressed":o===e,onClick:()=>u(e),children:a},e))}),"overview"===o&&(0,n.jsxs)("section",{className:"uw-section",children:[(0,n.jsxs)("div",{className:"uw-heading",children:[(0,n.jsx)("h2",{children:"Основная информация"}),(0,n.jsx)(F,{variant:"outline",onClick:()=>J("unit",e),children:"Редактировать юнит"})]}),(0,n.jsx)("dl",{className:"uw-info",children:[["Статус",e.data.status],["Тип",e.data.type],["Блок",e.data.block?R(e.data.block):"—"],["Этаж",e.data.floor],["Жилая площадь, м\xb2",e.data.livingArea],["Спален",e.data.bedrooms],["Тип владения",e.data.tenureType],..."Лизхолд"===e.data.tenureType?[["Лизхолд, лет",e.data.leaseholdYears]]:[]].map(([a,t])=>"Жилая площадь, м\xb2"===a?(0,n.jsx)(aj,{unit:e},a):(0,n.jsxs)("div",{children:[(0,n.jsx)("dt",{children:a}),(0,n.jsx)("dd",{children:0===t?0:t||"—"})]},a))}),e.data.masterPlanUrl&&/^https?:\/\//i.test(String(e.data.masterPlanUrl))&&(0,n.jsx)("a",{href:String(e.data.masterPlanUrl),target:"_blank",rel:"noopener noreferrer",className:"record-link",children:"Открыть мастер-план ↗"})]}),(!penaltyPilot||!unitCompanyName(a,e))&&"overview"!==o&&"history"!==o&&(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)("div",{className:"uw-heading uw-deal-picker",children:[(0,n.jsxs)("label",{children:["Сделка",(0,n.jsxs)(n.Fragment,{children:[unitCompanyName(a,e)?(0,n.jsx)(q,{"aria-label":"Сделка",readOnly:true,value:unitClientChain(a,e)}):(0,n.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:8},children:[(0,n.jsx)(F,{variant:"outline","aria-label":"Указать юридическое лицо",title:"Указать юридическое лицо",onClick:()=>onEditCompany(e.data.project),children:"—"}),(0,n.jsx)(q,{"aria-label":"Сделка",readOnly:true,value:unitClientChain(a,e).split(" → ").slice(1).join(" → ")||"—"})]}),!penaltyPilot&&o!=="payments"&&(0,n.jsxs)("label",{style:{marginTop:10},children:["Договор",(0,n.jsxs)("select",{"aria-label":"Выбор сделки",value:c?.id||"",onChange:e=>d(e.target.value),children:[!l.length&&(0,n.jsx)("option",{value:"",children:"Сделок пока нет"}),l.map(e=>(0,n.jsxs)("option",{value:e.id,children:[e.data.name," \xb7 ",R(e.data.client)," \xb7 ",e.data.status]},e.id))]})]})]})]})]}),c&&!penaltyPilot&&["deal","payments","history"].includes(o)&&(0,n.jsx)("p",{className:"uw-note",children:"Перепродажа инвестора"===c.data.saleType?`Перепродажа инвестора: ${R(c.data.sellerClient)} → ${R(c.data.client)}. Суммы этой сделки учитываются отдельно; покрытие долга перед компанией отражено в первоначальной продаже.`:`Продажа компании → ${R(c.data.client)}`}),E&&o!=="stages"&&o!=="payments"&&"client"!==o&&"terms"!==o&&(0,n.jsx)("div",{className:"uw-budget",children:[[c?.data.saleType==="Перепродажа инвестора"?"Цена перепродажи":"Цена первичной продажи",E.price],["Получено деньгами",E.cash],["Покрыто из перепродажи",E.resaleCovered],["Зачтено",E.credit],["Прощено",E.forgiven],["Остаток по договору",E.remaining],...E.overpayment?[["Переплата",E.overpayment]]:[]].filter(([e,a])=>!["Покрыто из перепродажи","Зачтено","Прощено"].includes(String(e))||Number(a)>0).filter(([label])=>label!=="Остаток по договору"||!unitDealSettlement(c,E)).map(([e,t])=>"Покрыто из перепродажи"===e?(0,n.jsx)(aw,{rows:a,receipts:E.principalReceipts,amount:E.resaleCovered,onSelect:e=>{d(e.id),u("deal")}},e):"Зачтено"===e?(0,n.jsx)(aC,{receipts:E.principalReceipts.filter(e=>!budgetResaleReceipt(e)),amount:E.credit,onSelect:e=>J("receipt",e)},e):(0,n.jsxs)("div",{children:[(0,n.jsx)("span",{children:e}),(0,n.jsxs)("strong",{children:[g(Number(t))," ",(0,n.jsx)("small",{children:"USD"}),e==="Получено деньгами"&&(0,n.jsx)(UnitSettlementBadge,{deal:c,totals:E})]})]},e))})]}),c&&(o==="deal"||o==="payments")&&n.jsx(FinancierUnitLedger,{ledger:financierLedger(a),entry:financierRowsFor(financierLedger(a),e,c)}),(penaltyPilot?"client"===o&&(0,n.jsx)(ClientContactsHistory,{unit:e,rows:a,initialDeal:initialClientDeal,onEdit:client=>J("client",client),onAssign:deal=>{d(deal.id);J("deal",deal)},onAdd:last=>{J("client");h({kind:"client",scope:"contact-create",data:{...ay("client"),coBuyerNames:""},nextDeal:{...ay("deal"),unit:e.id,status:"Черновик",saleType:last?"Перепродажа инвестора":"Продажа компании",sellerClient:last?.data.client||""}})}}):"client"===o&&(0,n.jsx)(n.Fragment,{children:(0,n.jsxs)("section",{className:"uw-section",children:[(0,n.jsxs)("div",{className:"uw-heading",children:[(0,n.jsx)("h2",{children:"Клиент и контакты"}),!Q&&(0,n.jsx)(F,{variant:"outline",onClick:()=>J("deal",c,{unit:e.id,name:`Юнит ${e.data.name}`,status:"Черновик"}),children:"Указать покупателя"})]}),Q?(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("dl",{className:"uw-info",children:[["Клиент",Q.data.name],["Тип клиента",Q.data.type],["Менеджер",Q.data.manager],["Телефон",Q.data.phone],["Email",Q.data.email],["Язык общения",Q.data.communicationLanguage],["Гражданство",Q.data.citizenship],["Дата рождения",/^\d{4}-\d{2}-\d{2}$/.test(String(Q.data.birthDate||""))?String(Q.data.birthDate).split("-").reverse().join("."):Q.data.birthDate],["Номер паспорта",Q.data.passportNumber],["Адрес",Q.data.address],["Со-покупатели",c?.data.coBuyerNames]].map(([e,a])=>(0,n.jsxs)("div",{style:{gridColumn:["Адрес","Со-покупатели"].includes(e)?"1 / -1":void 0},children:[(0,n.jsx)("dt",{children:e}),(0,n.jsx)("dd",{style:{overflowWrap:"anywhere",whiteSpace:"pre-wrap"},children:(0,n.jsx)(V,{value:e==="Со-покупатели"?coBuyerDisplay(a):a||"Не указано"})})]},e))}),(0,n.jsx)(F,{variant:"outline",onClick:()=>J("client",Q),children:"Редактировать клиента"})]}):(0,n.jsx)("p",{children:"Покупатель выбирается в договоре. Там же можно создать нового клиента и привязать его к сделке."})]})})),!penaltyPilot&&E&&c&&"payments"===o&&(0,n.jsx)(az,{deal:c,rows:a,accrued:E.penaltyAccrued,onAccrue:e=>J("payment",void 0,e),onEdit:Z}),!penaltyPilot&&E&&["payments","history"].includes(o)&&(0,n.jsx)(aS,{accrued:E.penaltyAccrued,cash:E.penaltyCash,credits:E.penaltyCredits,remaining:E.penaltyRemaining}),!penaltyPilot&&"payments"===o&&c&&(0,n.jsx)(aT,{deal:c,rows:a}),(unifiedWorkbenchUnit(e,a)?"deal"===o&&(0,n.jsx)(DealParticipantsHistory,{unit:e,rows:a,onEdit:deal=>{d(deal.id);J("deal",deal)},onTerms:deal=>{d(deal.id);J("deal",deal);h({kind:"deal",row:deal,data:{...ay("deal"),...deal.data},scope:"terms"})},onAdd:last=>J("deal",void 0,{unit:e.id,name:`Юнит ${e.data.name} · Новый договор`,status:"Черновик",saleType:last?"Перепродажа инвестора":"Продажа компании",sellerClient:last?.data.client||""})}):"deal"===o&&c&&(0,n.jsx)(n.Fragment,{children:(0,n.jsxs)("section",{className:"uw-section",children:[(0,n.jsxs)("div",{className:"uw-heading",children:[(0,n.jsx)("h2",{children:"Договор и участники"}),(0,n.jsx)(F,{variant:"outline",onClick:()=>u("terms"),children:"Условия клиентского договора"}),(0,n.jsx)(F,{variant:"outline",onClick:()=>J("deal",c),children:"Редактировать договор"})]}),(0,n.jsx)("dl",{className:"uw-info",children:[["Покупатель",R(c.data.client)],["Со-покупатели",c.data.coBuyerNames],["Название",c.data.name],["Статус",c.data.status],["Подписан",c.data.signatureDate],["Агентство",R(c.data.agency)],["Агент",R(c.data.agent)],["Договор — документ",c.data.contractDocument],["Папка документов",c.data.documentFolder]].filter(([e])=>"Агент"!==e||!s(a,c.data.agency)).map(([e,a])=>(0,n.jsxs)("div",{children:[(0,n.jsx)("dt",{children:e}),(0,n.jsx)("dd",{children:(0,n.jsx)(V,{value:e==="Со-покупатели"?coBuyerDisplay(a):a||"Не указано"})})]},e))}),(0,n.jsx)("p",{className:"uw-note",children:"Агентство, агент и покупатели выбираются при редактировании договора. Там же можно создать недостающую запись."})]})})),!penaltyPilot&&"deal"===o&&c&&E&&(0,n.jsx)(aS,{accrued:E.penaltyAccrued,cash:E.penaltyCash,credits:E.penaltyCredits,remaining:E.penaltyRemaining}),(unifiedWorkbenchUnit(e,a)?"terms"===o&&(0,n.jsx)(DealTermsHistory,{unit:e,rows:a,onEdit:deal=>{d(deal.id);J("deal",deal);h({kind:"deal",row:deal,data:{...ay("deal"),...deal.data},scope:"terms"})}}):"terms"===o&&c&&(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)("section",{className:"uw-section",children:[(0,n.jsxs)("div",{className:"uw-heading",children:[(0,n.jsxs)("div",{children:[(0,n.jsx)("h2",{children:"Условия клиентского договора"}),(0,n.jsxs)("p",{className:"uw-note",children:[c.data.name," \xb7 ",R(c.data.client)]})]}),(0,n.jsx)(F,{onClick:Z,children:"Редактировать условия"})]}),(0,n.jsx)("p",{className:"uw-note",children:"Условия и документы относятся только к выбранному договору. При переключении сделки показывается её собственная информация."})]}),aL.map(([e,a])=>(0,n.jsxs)("section",{className:"uw-section",children:[(0,n.jsx)("h3",{children:e}),(0,n.jsx)("dl",{className:"uw-info",children:a.map(e=>(0,n.jsxs)("div",{children:[(0,n.jsx)("dt",{children:af.deal.find(a=>a.key===e)?.label}),(0,n.jsx)("dd",{children:(0,n.jsx)(V,{value:0===c.data[e]?"0":c.data[e]||"Не указано"})})]},e))})]},e))]})),"stages"===o&&(0,n.jsxs)("section",{className:"uw-section",children:[(0,n.jsxs)("div",{className:"uw-heading",children:[(0,n.jsx)("h2",{children:"Этапы строительства"}),(0,n.jsx)(F,{variant:"outline",onClick:()=>J("stage",void 0,{project:String(e.data.project||L(e.data.block)?.data.project||""),block:String(e.data.block||""),number:Math.max(0,...a.filter(t=>"stage"===t.kind&&k(a,t,e)).map(e=>Number(e.data.number)))+1}),children:"Добавить этап"})]}),(0,n.jsx)("p",{className:"uw-note",children:"Этапы общие для блока или проекта. После сохранения состояния \xabЗавершён\xbb и фактической даты активируются связанные платежи всех сделок. Плановая дата сама по себе не создаёт обязанность платить."}),(0,n.jsx)("div",{className:"uw-table",children:(0,n.jsxs)("table",{children:[(0,n.jsx)("thead",{children:(0,n.jsxs)("tr",{children:[(0,n.jsx)("th",{children:"Этап"}),(0,n.jsx)("th",{children:"Плановая дата завершения"}),(0,n.jsx)("th",{children:"Состояние"}),(0,n.jsx)("th",{children:"Фактическая дата завершения"}),(0,n.jsx)("th",{})]})}),(0,n.jsx)("tbody",{children:a.filter(t=>"stage"===t.kind&&k(a,t,e)).sort((e,a)=>Number(e.data.number)-Number(a.data.number)).map(e=>(0,n.jsxs)("tr",{children:[(0,n.jsxs)("td",{children:[e.data.number,". ",e.data.name]}),(0,n.jsx)("td",{children:stagePlannedLabel(e)}),(0,n.jsx)("td",{children:e.data.status||"Не начат"}),(0,n.jsx)("td",{children:e.data.completedDate||"—"}),(0,n.jsx)("td",{children:(0,n.jsx)(F,{variant:"outline",onClick:()=>J("stage",e),children:"Редактировать"})})]},e.id))})]})})]}),["deal","payments","terms"].includes(o)&&!c&&(0,n.jsxs)("section",{className:"uw-section",children:[(0,n.jsx)("h2",{children:"Сделка ещё не создана"}),(0,n.jsx)("p",{className:"uw-note",children:"Добавьте договор и выберите покупателя. После сохранения здесь появятся бюджет, график платежей и поступления."})]}),"payments"===o&&renderPaymentsHistory(),"history"===o&&(0,n.jsxs)("section",{className:"uw-section",children:[(0,n.jsx)("h2",{children:"Все сделки по юниту"}),l.map(e=>(0,n.jsxs)("div",{className:"uw-history",children:[(0,n.jsxs)("div",{children:[(0,n.jsxs)("strong",{children:["Перепродажа инвестора"===e.data.saleType?R(e.data.sellerClient):"Компания"," → ",R(e.data.client)]}),(0,n.jsxs)("p",{children:[e.data.name," \xb7 ",e.data.status," \xb7 ",e.data.signatureDate||"Дата не указана"]}),(0,n.jsxs)("p",{children:[e.data.saleType||"Продажа компании",": ",g(Number(e.data.price))," USD"]}),(0,n.jsx)(aT,{deal:e,rows:a})]}),(0,n.jsx)(F,{variant:"outline",onClick:()=>{d(e.id),u("deal")},children:"Открыть сделку"})]},e.id)),!l.length&&(0,n.jsx)("p",{children:"Сделок пока нет."}),es.length>0&&(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("h2",{children:"Перевложения"}),es.map(e=>(0,n.jsxs)("p",{children:[R(e.data.from)," → ",R(e.data.to)," \xb7 ",g(budgetAmount(e))," USD \xb7 ",e.data.status]},e.id))]})]})]})]})]})})}function stagePlannedLabel(stage){return String(stage.data.plannedPeriodText||"").trim()||stage.data.plannedDate||w(String(stage.data.month||""))}const projectManualReviewCache=new WeakMap;
const projectManualReviewAuditFields=[{key:"manualReviewStatus",label:"Ручная проверка проекта"},{key:"manualReviewedAt",label:"Дата ручной проверки"},{key:"manualReviewedBy",label:"Проверил вручную"}];
function manualReviewStable(value){if(Array.isArray(value))return value.map(manualReviewStable);if(value&&typeof value==="object")return Object.fromEntries(Object.keys(value).sort().filter(key=>!/^manualReview|^manualReviewed/.test(key)).map(key=>[key,manualReviewStable(value[key])]));return value}
function projectManualReviewSignature(rows,project){
 let cache=projectManualReviewCache.get(rows);if(!cache){cache=new Map;projectManualReviewCache.set(rows,cache)}if(cache.has(project.id))return cache.get(project.id);
 const chosen=new Map([[project.id,project]]),unitIds=new Set,blockIds=new Set,dealIds=new Set,paymentIds=new Set;
 for(const row of rows){const d=row.data;if(d.project===project.id&&["block","unit","stage","historicalUnit"].includes(row.kind)){chosen.set(row.id,row);if(row.kind==="unit")unitIds.add(row.id);if(row.kind==="block")blockIds.add(row.id)}}
 for(const row of rows){const d=row.data;if(row.kind==="deal"&&(d.project===project.id||unitIds.has(d.unit))){chosen.set(row.id,row);dealIds.add(row.id)}if(row.kind==="stage"&&blockIds.has(d.block))chosen.set(row.id,row);if(row.kind==="historicalUnit"&&unitIds.has(d.destinationUnit))chosen.set(row.id,row)}
 for(const row of rows)if(row.kind==="payment"&&dealIds.has(row.data.deal)){chosen.set(row.id,row);paymentIds.add(row.id)}
 for(const row of rows){const d=row.data;if(row.kind==="receipt"&&paymentIds.has(d.payment))chosen.set(row.id,row);if(row.kind==="transfer"&&(chosen.has(d.from)||chosen.has(d.to)||d.project===project.id))chosen.set(row.id,row)}
 const byId=new Map(rows.map(row=>[row.id,row]));for(const row of [...chosen.values()])for(const key of ["client","coBuyer","agency","agent","seller","destinationUnit"]){const ref=byId.get(row.data[key]);if(ref&&["client","agency","agent"].includes(ref.kind))chosen.set(ref.id,ref)}
 for(const row of rows)if(row.kind==="discrepancy"&&chosen.has(row.data.entityId))chosen.set(row.id,row);
 const snapshot=[...chosen.values()].sort((a,b)=>a.id.localeCompare(b.id)).map(row=>({id:row.id,kind:row.kind,data:manualReviewStable(row.data)}));
 const financial=rows.filter(row=>row.kind==="sourceSummary").flatMap(row=>(row.data.projectTotals||[]).filter(item=>item.project===(project.data.sourceProjectName||project.data.name)||(project.data.recordType==="Исторический"&&item.isLegacy)).map(item=>({source:row.id,project:item.project,cash:item.cash,expected:item.expected,problem:item.problem})));snapshot.push({sourceTotals:financial});
 const signature=manualReviewFingerprint(JSON.stringify(snapshot));
 cache.set(project.id,signature);return signature;
}
function manualReviewFingerprint(text){
 let first=2166136261,second=2246822507;
 for(let i=0;i<text.length;i++){
  const code=text.charCodeAt(i);
  first=Math.imul(first^code,16777619);
  second=Math.imul(second^code,3266489909);
 }
 return "v1:"+(first>>>0).toString(16).padStart(8,"0")+(second>>>0).toString(16).padStart(8,"0");
}
function unitManualReviewSignature(rows,unit){
 const deals=rows.filter(row=>row.kind==="deal"&&row.data.unit===unit.id);
 const dealIds=new Set(deals.map(row=>row.id));
 const payments=rows.filter(row=>row.kind==="payment"&&dealIds.has(row.data.deal));
 const paymentIds=new Set(payments.map(row=>row.id));
 const clientIds=new Set(deals.flatMap(row=>[row.data.client,row.data.coBuyer]));
 const receipts=rows.filter(row=>row.kind==="receipt"&&paymentIds.has(row.data.payment));
 const agreements=wholeHotelAgreementRows(rows).filter(row=>row.data.allocations.some(item=>item.unit===unit.id));
 const issues=rows.filter(row=>row.kind==="discrepancy"&&row.data.entityId===unit.id);
 const clients=rows.filter(row=>row.kind==="client"&&clientIds.has(row.id));
 const data=[unit,...deals,...payments,...receipts,...agreements,...issues,...clients].sort((a,b)=>a.id.localeCompare(b.id));
 return manualReviewFingerprint(JSON.stringify(data.map(row=>({id:row.id,kind:row.kind,data:manualReviewStable(row.data)}))));
}
function RecordManualReviewButton({project,rows,onSaved}){
 const[busy,setBusy]=C.useState(false),[error,setError]=C.useState("");
 const isUnit=project.kind==="unit";
 const signature=isUnit?unitManualReviewSignature(rows,project):projectManualReviewSignature(rows,project);
 const hasReview=project.data.manualReviewStatus==="Проверено",verified=hasReview&&project.data.manualReviewFingerprint===signature,stale=hasReview&&!verified;
 async function toggle(event){
  event.preventDefault();
  event.stopPropagation();
  if(busy)return;
  setBusy(true);
  setError("");
  try{
   const payload={action:"manualReview",kind:project.kind,id:project.id,version:project.version,fingerprint:signature,verified:!verified};
   const response=await H.St("/api/workspace",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload),signal:AbortSignal.timeout(20000)});
   const result=await response.json();
   if(!response.ok)throw Error(result.error||"Не удалось сохранить отметку. Обновите данные и повторите.");
   const saved=result.record;
   if(saved?.id!==project.id||saved.kind!==project.kind||![Number(project.version),Number(project.version)+1].includes(saved.version)||saved.data?.manualReviewStatus!==(verified?"":"Проверено")||saved.data?.manualReviewFingerprint!==(verified?"":signature))throw Error("База не подтвердила отметку. Обновите данные.");
   onSaved(saved);
  }catch(cause){setError(cause?.name==="TimeoutError"?"База не ответила вовремя. Обновите данные перед повторной попыткой.":cause instanceof Error?cause.message:"Не удалось сохранить отметку")}
  finally{setBusy(false)}
 }
 const showRepeatNotice=stale&&project.id!=="b6f0b021-e5b0-40c3-9b90-7b21c6b915d6";
 return n.jsxs("div",{className:"project-manual-review "+(verified?"verified":stale?"stale":"pending"),"aria-live":"polite",children:[n.jsxs("button",{type:"button",className:"manual-review-button",disabled:busy,"aria-pressed":verified,"aria-label":"Проверено полностью вручную — "+project.data.name,title:verified?"Снять отметку ручной проверки":stale?"Подтвердить повторную проверку изменённых данных":"Нажмите после ручной проверки всех цифр и данных" + (isUnit?" юнита":" проекта"),onClick:toggle,children:[n.jsx("span",{"aria-hidden":true,children:busy?"…":verified?"✓":stale?"↻":"○"}),"Проверено полностью вручную"]}),showRepeatNotice&&n.jsx("small",{children:"Данные изменились. Требуется повторная проверка."}),error&&n.jsx("small",{role:"alert",className:"manual-review-error",children:error})]});
}

function projectLocationLink(project){const location=String(project.data.location||"").trim();if(!location)return "Локация не указана";const stored=String(project.data.locationMapUrl||"").trim(),href=/^https?:\/\//i.test(stored)?stored:"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(location+" Bali Indonesia");return n.jsx("a",{className:"project-location-link",href,target:"_blank",rel:"noopener noreferrer nofollow",onClick:event=>event.stopPropagation(),style:{fontSize:"inherit",fontWeight:"inherit",color:"inherit",textDecoration:"underline",textUnderlineOffset:"2px"},children:location})}const projectMasterplanSources={"f8bf8d3c-0c54-462e-89f4-d526c7ddfc5c":{"plans":[{"id":"1bHc-jDzuFGqRH-rCZMqzB1TzhGgZ9aE3","label":"Генеральный план","url":"https://drive.google.com/file/d/1bHc-jDzuFGqRH-rCZMqzB1TzhGgZ9aE3/view","previewUrl":"https://drive.google.com/file/d/1bHc-jDzuFGqRH-rCZMqzB1TzhGgZ9aE3/preview"},{"id":"1yc6Cm_b4ZIoN1D0n4q1K_aJWV-svsOR4","label":"Схема нумерации вилл","url":"https://drive.google.com/file/d/1yc6Cm_b4ZIoN1D0n4q1K_aJWV-svsOR4/view","previewUrl":"https://drive.google.com/file/d/1yc6Cm_b4ZIoN1D0n4q1K_aJWV-svsOR4/preview"}]},"ca8be2bc-3ab9-4f06-80f2-497682a8c228":{"plans":[{"id":"1wR_HqTn2gUuD5BAMXu1OiYTrDrJBY3xH","label":"Генеральный план","url":"https://drive.google.com/file/d/1wR_HqTn2gUuD5BAMXu1OiYTrDrJBY3xH/view","previewUrl":"https://drive.google.com/file/d/1wR_HqTn2gUuD5BAMXu1OiYTrDrJBY3xH/preview"}]},"11701922-d218-4bbf-84dd-6d582ecf6601":{"plans":[{"id":"1LV8pCyKi12bXMExHj2hl0bAbvFORLI5a","label":"Генеральный план","url":"https://drive.google.com/file/d/1LV8pCyKi12bXMExHj2hl0bAbvFORLI5a/view","previewUrl":"https://drive.google.com/file/d/1LV8pCyKi12bXMExHj2hl0bAbvFORLI5a/preview"}]},"b6f0b021-e5b0-40c3-9b90-7b21c6b915d6":{"plans":[{"id":"1x-vj2is4LxPgv1u_iCQLaEiUZhBCKjyC","label":"U Villas I","url":"https://drive.google.com/file/d/1x-vj2is4LxPgv1u_iCQLaEiUZhBCKjyC/view","previewUrl":"https://drive.google.com/file/d/1x-vj2is4LxPgv1u_iCQLaEiUZhBCKjyC/preview"},{"id":"1wiYvrTLTQghxB6PeFoIv9E-Ujtw5M0_C","label":"U Villas II","url":"https://drive.google.com/file/d/1wiYvrTLTQghxB6PeFoIv9E-Ujtw5M0_C/view","previewUrl":"https://drive.google.com/file/d/1wiYvrTLTQghxB6PeFoIv9E-Ujtw5M0_C/preview"}]},"18b942aa-cf04-4355-9e75-be1a2f9bb36b":{"plans":[{"id":"1gj4kHdZUi3cbUEQGFWDV-90JUInHIvm1","label":"Виллы: мастер-план с номерами","url":"https://drive.google.com/file/d/1gj4kHdZUi3cbUEQGFWDV-90JUInHIvm1/view","previewUrl":"https://drive.google.com/file/d/1gj4kHdZUi3cbUEQGFWDV-90JUInHIvm1/preview"},{"id":"1-eAcSXYPe-rWGLka79EyDzaMPnZLx5i0","label":"Апартаменты: поэтажные планы","url":"https://drive.google.com/file/d/1-eAcSXYPe-rWGLka79EyDzaMPnZLx5i0/view","previewUrl":"https://drive.google.com/file/d/1-eAcSXYPe-rWGLka79EyDzaMPnZLx5i0/preview"}]},"5fec5f9b-f483-4e82-8c2b-4c01cdd45a3d":{"plans":[{"id":"1yrbQBydzZIPrxtbSdbHnGrTyCBbQR6Pw","label":"Общий генеральный план","url":"https://drive.google.com/file/d/1yrbQBydzZIPrxtbSdbHnGrTyCBbQR6Pw/view","previewUrl":"https://drive.google.com/file/d/1yrbQBydzZIPrxtbSdbHnGrTyCBbQR6Pw/preview"},{"id":"10IZCUr1Q6bPNoe-vaui9D5Os8RJWR470","label":"Блок D: архитектурные планы","url":"https://drive.google.com/file/d/10IZCUr1Q6bPNoe-vaui9D5Os8RJWR470/view","previewUrl":"https://drive.google.com/file/d/10IZCUr1Q6bPNoe-vaui9D5Os8RJWR470/preview"}],"notice":"В найденных планах нет полной нумерации всех юнитов. Текущий порядок карточек сохранён."},"8cd96b10-a3e8-4318-814b-29faddbfe896":{"plans":[{"id":"1cRBSLuRL7-NBqk5wFY8oNG2EAfDnhTh7","label":"Общий генеральный план","url":"https://drive.google.com/file/d/1cRBSLuRL7-NBqk5wFY8oNG2EAfDnhTh7/view","previewUrl":"https://drive.google.com/file/d/1cRBSLuRL7-NBqk5wFY8oNG2EAfDnhTh7/preview"},{"id":"14HRjHpJldHz8j0hUV9xzKESAwDsmU7up","label":"Апартаменты: план с нумерацией","url":"https://drive.google.com/file/d/14HRjHpJldHz8j0hUV9xzKESAwDsmU7up/view","previewUrl":"https://drive.google.com/file/d/14HRjHpJldHz8j0hUV9xzKESAwDsmU7up/preview"},{"id":"1ffDo0Q3Hb3qqH1YA1SPp3jzOzv-EVQH4","label":"Апартаменты: новый архитектурный план","url":"https://drive.google.com/file/d/1ffDo0Q3Hb3qqH1YA1SPp3jzOzv-EVQH4/view","previewUrl":"https://drive.google.com/file/d/1ffDo0Q3Hb3qqH1YA1SPp3jzOzv-EVQH4/preview"}],"notice":"Нумерация нового плана требует подтверждения. Текущий порядок карточек сохранён."},"29cd54fb-eaeb-4cf2-9320-2e685395e313":{"plans":[{"id":"1tM854TQVyG7odzn5qYqBFE4d7lnX-Ee_","label":"Апартаменты и пентхаусы: поэтажные планы","url":"https://drive.google.com/file/d/1tM854TQVyG7odzn5qYqBFE4d7lnX-Ee_/view","previewUrl":"https://drive.google.com/file/d/1tM854TQVyG7odzn5qYqBFE4d7lnX-Ee_/preview"}]},"c65f9e7b-ee24-4126-ac97-65abd2162ac2":{"plans":[{"id":"1UnUCmWp4njsGPJmwA9ULzwMVd6DIQDkU","label":"Виллы и апартаменты: мастер-план","url":"https://drive.google.com/file/d/1UnUCmWp4njsGPJmwA9ULzwMVd6DIQDkU/view","previewUrl":"https://drive.google.com/file/d/1UnUCmWp4njsGPJmwA9ULzwMVd6DIQDkU/preview"}]},"ebdb6b9e-218b-4da6-9479-eb009051a456":{"plans":[],"notice":"Обновлённый генеральный план ещё не готов. Текущая нумерация и порядок юнитов сохранены.","emptyText":"Мастер-план появится после подтверждения обновлённой версии."}};
function unitCardHeading(unit){const name=String(unit.data.name||""),type=String(unit.data.type||"");if(/^(Вилла|Villa|Апартамент|Apartment|Пентхаус|Penthouse|Smart\s*villa)/i.test(name))return name;const label=type==="Апартаменты"?"Апартамент":type==="Пентхаус"?"Пентхаус":type==="Вилла"||type==="Smart villa"?"Вилла":"Юнит";return label+" "+name}

const currentOverviewSources={"ca8be2bc-3ab9-4f06-80f2-497682a8c228":{"plans":[{"id":"overview","label":"Общий мастер-план","url":"https://drive.google.com/file/d/1wR_HqTn2gUuD5BAMXu1OiYTrDrJBY3xH/view","previewUrl":"https://drive.google.com/file/d/1wR_HqTn2gUuD5BAMXu1OiYTrDrJBY3xH/preview","sourceId":"1wR_HqTn2gUuD5BAMXu1OiYTrDrJBY3xH","isOverview":true,"description":"Общий план территории: пять вилл."}],"notice":"На общем плане показаны пять вилл. Продажные номера на чертеже не подтверждены; существующие номера в программе сохранены.","overviewScope":"whole-site-buildings-not-each-apartment"},"5fec5f9b-f483-4e82-8c2b-4c01cdd45a3d":{"plans":[{"id":"overview","label":"Общий мастер-план","url":"https://drive.google.com/file/d/1yrbQBydzZIPrxtbSdbHnGrTyCBbQR6Pw/view","previewUrl":"https://drive.google.com/file/d/1yrbQBydzZIPrxtbSdbHnGrTyCBbQR6Pw/preview","sourceId":"1yrbQBydzZIPrxtbSdbHnGrTyCBbQR6Pw","isOverview":true,"description":"Общий вид корпусов и вилл. Чертёж концептуальный; он не подтверждает полный актуальный перечень продажных юнитов."},{"id":"10IZCUr1Q6bPNoe-vaui9D5Os8RJWR470","label":"Блок D: архитектурные планы","url":"https://drive.google.com/file/d/10IZCUr1Q6bPNoe-vaui9D5Os8RJWR470/view","previewUrl":"https://drive.google.com/file/d/10IZCUr1Q6bPNoe-vaui9D5Os8RJWR470/preview"}],"notice":"Концептуальный общий план. Полное соответствие текущим продажным номерам всех юнитов не подтверждено; состав и количество юнитов в базе по нему не меняются.","overviewScope":"whole-site-buildings-not-each-apartment"},"8cd96b10-a3e8-4318-814b-29faddbfe896":{"plans":[{"id":"overview","label":"Общий мастер-план","url":"https://drive.google.com/file/d/1cRBSLuRL7-NBqk5wFY8oNG2EAfDnhTh7/view","previewUrl":"https://drive.google.com/file/d/1cRBSLuRL7-NBqk5wFY8oNG2EAfDnhTh7/preview","sourceId":"1cRBSLuRL7-NBqk5wFY8oNG2EAfDnhTh7","isOverview":true,"description":"Общий план территории: 24 виллы и корпус апарт-отеля; квартиры разбираются на отдельных планах."},{"id":"14HRjHpJldHz8j0hUV9xzKESAwDsmU7up","label":"Апартаменты: план помещений","url":"https://drive.google.com/file/d/14HRjHpJldHz8j0hUV9xzKESAwDsmU7up/view","previewUrl":"https://drive.google.com/file/d/14HRjHpJldHz8j0hUV9xzKESAwDsmU7up/preview","description":"Имеющиеся обозначения помещений не являются подтверждённой новой продажной нумерацией."},{"id":"1ffDo0Q3Hb3qqH1YA1SPp3jzOzv-EVQH4","label":"Апартаменты: новый архитектурный план","url":"https://drive.google.com/file/d/1ffDo0Q3Hb3qqH1YA1SPp3jzOzv-EVQH4/view","previewUrl":"https://drive.google.com/file/d/1ffDo0Q3Hb3qqH1YA1SPp3jzOzv-EVQH4/preview"}],"notice":"Общий план показывает виллы и здание апарт-отеля. Продажная нумерация апартаментов требует подтверждения; технические номера помещений не считаются номерами квартир.","overviewScope":"whole-site-buildings-not-each-apartment"},"ebdb6b9e-218b-4da6-9479-eb009051a456":{"plans":[{"id":"overview","label":"Общий мастер-план","isOverview":true,"placeholder":true,"emptyText":"Обновлённый общий мастер-план ещё не утверждён. Старая схема не соответствует новой нумерации и здесь не используется."}],"notice":"Обновлённый общий мастер-план ещё не утверждён. Старая схема не соответствует новой нумерации и здесь не используется.","overviewScope":"unavailable"},"53e4e22d-2616-40b6-a0b4-71c4212a326b":{"plans":[{"id":"overview","label":"Общий мастер-план","isOverview":true,"placeholder":true,"emptyText":"Общий мастер-план нового проекта пока не предоставлен. План прежнего Green Village к нему не относится."}],"notice":"Общий мастер-план нового проекта пока не предоставлен. План прежнего Green Village к нему не относится.","overviewScope":"unavailable"},"4d5d7b8e-986c-43c3-915f-f796ae7844a9":{"plans":[{"id":"overview","label":"Общий мастер-план","isOverview":true,"placeholder":true,"emptyText":"Общий мастер-план проекта пока не предоставлен."}],"notice":"Общий мастер-план проекта пока не предоставлен.","overviewScope":"unavailable"},"f60f9646-1de1-42ad-abd9-376ce12f3c41":{"plans":[{"id":"overview","label":"Общий мастер-план","isOverview":true,"placeholder":true,"emptyText":"Общий мастер-план для этой отдельной записи проекта не подтверждён. Не объединяем её с новым или историческим Green Village."}],"notice":"Общий мастер-план для этой отдельной записи проекта не подтверждён. Не объединяем её с новым или историческим Green Village.","overviewScope":"unavailable"}};Object.assign(projectMasterplanSources,currentOverviewSources);
function ProjectMasterplanSourceTabs({project,legacy,sources}){const [selected,setSelected]=C.useState(sources.plans?.[0]?.id||""),plan=sources.plans?.find(p=>p.id===selected)||sources.plans?.[0];return n.jsxs(ai,{defaultValue:"cards",children:[n.jsxs(ar,{children:[n.jsx(ad,{value:"cards",children:"Шахматка и список"}),n.jsx(ad,{value:"masterplan",children:"Мастер-план"})]}),n.jsx(ac,{value:"cards",children:legacy}),n.jsxs(ac,{value:"masterplan",children:[n.jsxs("section",{className:"block-body",children:[sources.notice&&n.jsx("p",{className:"muted-note",children:sources.notice}),plan?n.jsxs(n.Fragment,{children:[sources.plans.length>1&&n.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap",marginBottom:16},children:sources.plans.map(p=>n.jsx(F,{variant:p.id===plan.id?"default":"outline",size:"sm",onClick:()=>setSelected(p.id),children:p.label},p.id))}),n.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap",marginBottom:12},children:[n.jsx("h3",{style:{fontSize:16,margin:0},children:plan.label}),plan.url&&n.jsx("a",{href:plan.url,target:"_blank",rel:"noopener noreferrer",children:"Открыть мастер-план ↗"})]}),(plan.placeholder||!plan.previewUrl)?n.jsx("p",{className:"muted-note",children:plan.description||sources.emptyText||"Общий мастер-план пока не предоставлен."}):n.jsx("iframe",{key:plan.id,src:plan.previewUrl,title:project.data.name+" · "+plan.label,loading:"lazy",allowFullScreen:true,style:{display:"block",width:"100%",height:"min(78vh,900px)",minHeight:420,border:"1px solid #dce4f0",borderRadius:12,background:"#f8fafc"}}),n.jsx("p",{className:"muted-note",children:"Если просмотр не открылся, воспользуйтесь ссылкой «Открыть мастер-план»."})]}):n.jsx("p",{className:"muted-note",children:sources.emptyText||"Актуальный мастер-план пока не подтверждён."})]})]})]})}

const projectSiteplanGeometry={"72dece04-8cba-44e5-8cb2-c88a7cc15354":{"viewBox":[256.0,86.0,1197.421,904.36],"units":[{"id":"2c91d77b-3b2a-4076-884c-981775646f9c","sourceNumber":1,"active":false,"points":[[497.358,256.43],[530.56,270.912],[468.271,413.718],[435.069,399.236]],"labelX":503.385,"labelY":290.899,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"4800952e-715b-4e56-87da-c66761c57304","sourceNumber":2,"active":true,"points":[[530.56,270.912],[563.762,285.394],[501.473,428.2],[468.271,413.718]],"labelX":536.754,"labelY":305.299,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"f4b1f72d-3c66-4973-893a-c8c764f3038e","sourceNumber":3,"active":true,"points":[[563.762,285.394],[596.964,299.876],[534.675,442.682],[501.473,428.2]],"labelX":570.099,"labelY":319.879,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"c5f2cfe4-2ab5-46de-b44d-686544311ce8","sourceNumber":4,"active":true,"points":[[596.964,299.876],[630.166,314.358],[567.877,457.164],[534.675,442.682]],"labelX":603.059,"labelY":334.234,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"9852b7c9-f4ca-4ff3-a9a1-e00431332ae6","sourceNumber":5,"active":true,"points":[[630.166,314.358],[663.369,328.84],[601.08,471.646],[567.877,457.164]],"labelX":636.363,"labelY":348.858,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"3121f448-dc31-4607-9045-38139fb8e884","sourceNumber":6,"active":true,"points":[[663.369,328.84],[696.571,343.322],[634.282,486.129],[601.08,471.646]],"labelX":669.554,"labelY":363.194,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"f0de5523-9e9f-4df5-b5b2-c1abc82c41d3","sourceNumber":7,"active":true,"points":[[696.571,343.322],[729.773,357.804],[667.484,500.611],[634.282,486.129]],"labelX":702.724,"labelY":377.599,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"fa2c9db7-1226-42f2-8d7f-44a2b7866fcb","sourceNumber":8,"active":true,"points":[[729.773,357.804],[762.975,372.286],[700.686,515.093],[667.484,500.611]],"labelX":735.939,"labelY":392.114,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"ac550c3a-0bed-41a5-bee7-6e7eae78f236","sourceNumber":9,"active":true,"points":[[762.975,372.286],[796.177,386.768],[733.888,529.575],[700.686,515.093]],"labelX":769.064,"labelY":406.514,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"901ed4f0-d6b3-4412-a279-ce6a585c93cb","sourceNumber":10,"active":true,"points":[[796.177,386.768],[829.379,401.25],[767.09,544.057],[733.888,529.575]],"labelX":801.658,"labelY":420.674,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"e28cf795-fa10-4407-bf78-433835fb0660","sourceNumber":11,"active":true,"points":[[829.379,401.25],[862.581,415.732],[800.292,558.539],[767.09,544.057]],"labelX":834.225,"labelY":435.019,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"76f238a2-5e78-4426-ba1f-97b513c6a5dd","sourceNumber":12,"active":true,"points":[[862.581,415.732],[895.784,430.214],[833.495,573.021],[800.292,558.539]],"labelX":867.993,"labelY":449.539,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"f951735a-b59b-4c5d-941d-b46e6273d821","sourceNumber":13,"active":true,"points":[[895.784,430.214],[928.986,444.696],[866.697,587.503],[833.495,573.021]],"labelX":901.153,"labelY":463.999,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"f90e4169-81ef-47f8-8368-26314a181e37","sourceNumber":14,"active":true,"points":[[928.986,444.696],[962.188,459.178],[899.899,601.985],[866.697,587.503]],"labelX":934.378,"labelY":478.339,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"fba011c1-8dff-4695-a7af-2f55398a3686","sourceNumber":15,"active":true,"points":[[962.188,459.178],[995.39,473.66],[933.101,616.467],[899.899,601.985]],"labelX":967.538,"labelY":492.914,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"7b4df589-dc32-4a10-adee-867a15f13144","sourceNumber":16,"active":true,"points":[[995.39,473.66],[1028.592,488.142],[966.303,630.949],[933.101,616.467]],"labelX":1000.748,"labelY":507.314,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"57aef185-d4e6-4358-bbe7-5649365ad334","sourceNumber":17,"active":true,"points":[[1028.592,488.142],[1061.794,502.624],[999.505,645.431],[966.303,630.949]],"labelX":1033.873,"labelY":521.779,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"d8642595-59a8-4c5f-8522-2311d20da1cf","sourceNumber":18,"active":true,"points":[[1061.794,502.624],[1094.996,517.106],[1032.707,659.913],[999.505,645.431]],"labelX":1066.998,"labelY":536.234,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"c413f4f8-2136-4803-97e6-f7d1d494f4b0","sourceNumber":19,"active":true,"points":[[1094.996,517.106],[1128.199,531.588],[1065.91,674.395],[1032.707,659.913]],"labelX":1100.238,"labelY":550.634,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"dab1c9bf-3bcf-4d92-9c58-cbc2a285dfc3","sourceNumber":20,"active":true,"points":[[1128.199,531.588],[1161.401,546.07],[1099.112,688.877],[1065.91,674.395]],"labelX":1132.939,"labelY":565.154,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"a460b393-da43-4be4-b523-85c38ac80c2e","sourceNumber":21,"active":true,"points":[[1161.401,546.07],[1194.603,560.552],[1132.314,703.359],[1099.112,688.877]],"labelX":1165.506,"labelY":579.499,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"c8435b7e-6954-449d-992a-dc9f4753480e","sourceNumber":22,"active":true,"points":[[1194.603,560.552],[1227.805,575.034],[1165.516,717.841],[1132.314,703.359]],"labelX":1199.275,"labelY":594.019,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"3faa4ea1-93f6-4edf-b2d4-cdba0e559b9a","sourceNumber":23,"active":true,"points":[[1227.805,575.034],[1261.007,589.516],[1198.718,732.323],[1165.516,717.841]],"labelX":1232.434,"labelY":608.479,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"58022f6d-7fa0-42fe-aaeb-79dff66c2c7d","sourceNumber":24,"active":true,"points":[[1261.007,589.516],[1294.209,603.998],[1231.92,746.805],[1198.718,732.323]],"labelX":1265.66,"labelY":622.939,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"9ce37ffb-ae91-40fb-bbec-c405eb96f097","sourceNumber":25,"active":true,"points":[[1294.209,603.998],[1327.411,618.48],[1265.122,761.287],[1231.92,746.805]],"labelX":1298.82,"labelY":637.394,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"56e2733d-6f34-4b4a-ab57-5cc0fb41efde","sourceNumber":26,"active":true,"points":[[1327.411,618.48],[1360.614,632.962],[1298.325,775.769],[1265.122,761.287]],"labelX":1331.91,"labelY":651.794,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"9776991a-a571-4654-981b-61ff274556e8","sourceNumber":27,"active":false,"points":[[534.703,442.695],[567.908,457.178],[519.293,568.637],[486.088,554.154]],"labelX":514.954,"labelY":534.259,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"5201ef96-85cb-47d2-acb1-fc55a2fad768","sourceNumber":28,"active":true,"points":[[567.908,457.178],[601.113,471.661],[552.497,583.12],[519.293,568.637]],"labelX":548.198,"labelY":548.714,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"ad090135-519b-42d0-9233-d6b5c9371ca5","sourceNumber":29,"active":true,"points":[[601.113,471.661],[634.318,486.144],[585.702,597.603],[552.497,583.12]],"labelX":581.318,"labelY":563.234,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"55554f5f-9522-4f71-b7e4-81cb6ac5cfd4","sourceNumber":30,"active":true,"points":[[634.318,486.144],[667.523,500.628],[618.907,612.086],[585.702,597.603]],"labelX":614.604,"labelY":577.639,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"b16d7210-0ac9-49ec-9903-ddb5853eee91","sourceNumber":31,"active":true,"points":[[667.523,500.628],[700.728,515.111],[652.112,626.57],[618.907,612.086]],"labelX":647.051,"labelY":592.159,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"b97a004a-8d26-4b6a-91a5-6fc7d6405b7b","sourceNumber":32,"active":true,"points":[[700.728,515.111],[733.933,529.594],[685.317,641.053],[652.112,626.57]],"labelX":680.819,"labelY":606.559,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"cedc1ef2-799e-464e-ac21-beedfe3de768","sourceNumber":33,"active":true,"points":[[733.933,529.594],[767.138,544.077],[718.522,655.536],[685.317,641.053]],"labelX":714.099,"labelY":620.959,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"4a5356e3-a84b-4922-9575-8405a0a6115c","sourceNumber":34,"active":true,"points":[[767.138,544.077],[800.343,558.561],[751.727,670.019],[718.522,655.536]],"labelX":747.204,"labelY":635.479,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"570573ec-7400-442a-ade8-fdaed1a255f0","sourceNumber":35,"active":true,"points":[[800.343,558.561],[833.548,573.044],[784.932,684.503],[751.727,670.019]],"labelX":780.484,"labelY":649.879,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"6e202a5f-5983-4fbc-a07d-82ab8b6bb990","sourceNumber":36,"active":true,"points":[[833.548,573.044],[866.752,587.527],[818.137,698.986],[784.932,684.503]],"labelX":813.574,"labelY":664.399,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"2a721065-2831-4d4d-85e9-219c996cce04","sourceNumber":37,"active":true,"points":[[866.752,587.527],[899.957,602.01],[851.342,713.469],[818.137,698.986]],"labelX":846.699,"labelY":678.799,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"4e3efe58-3808-4389-8b40-d88363034170","sourceNumber":38,"active":true,"points":[[899.957,602.01],[933.162,616.493],[884.547,727.952],[851.342,713.469]],"labelX":879.944,"labelY":693.319,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"6152d99c-064a-45d2-b7f4-d278110eaf0b","sourceNumber":39,"active":true,"points":[[933.162,616.493],[966.367,630.977],[917.751,742.435],[884.547,727.952]],"labelX":913.064,"labelY":707.719,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"c0a14b7c-8ee1-44c5-ade0-eeefb81d0173","sourceNumber":40,"active":true,"points":[[966.367,630.977],[999.572,645.46],[950.956,756.919],[917.751,742.435]],"labelX":946.019,"labelY":722.114,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"0ab79d34-86d6-4850-9bbf-01bf77af5309","sourceNumber":41,"active":true,"points":[[999.572,645.46],[1032.777,659.943],[984.161,771.402],[950.956,756.919]],"labelX":978.586,"labelY":736.579,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"9d0aeb00-d3de-4a1b-a959-9c1d9020b262","sourceNumber":42,"active":true,"points":[[1032.777,659.943],[1065.982,674.426],[1017.366,785.885],[984.161,771.402]],"labelX":1012.354,"labelY":750.979,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"890d8307-0845-4210-baf4-68f0e04bca51","sourceNumber":43,"active":true,"points":[[1065.982,674.426],[1099.187,688.91],[1050.571,800.368],[1017.366,785.885]],"labelX":1045.634,"labelY":765.559,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"9619e340-ab83-4512-a12c-858f9b053b06","sourceNumber":44,"active":true,"points":[[1099.187,688.91],[1132.392,703.393],[1083.776,814.852],[1050.571,800.368]],"labelX":1078.739,"labelY":779.914,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"4c03fb21-ad55-476d-b3bd-c680bc936e8c","sourceNumber":45,"active":true,"points":[[1132.392,703.393],[1165.597,717.876],[1116.981,829.335],[1083.776,814.852]],"labelX":1111.899,"labelY":794.369,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"a861d1d5-ecb8-4164-af7e-c89cf5d05546","sourceNumber":46,"active":true,"points":[[1165.597,717.876],[1198.802,732.359],[1150.186,843.818],[1116.981,829.335]],"labelX":1145.11,"labelY":808.874,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"72318d56-c632-44aa-b63c-2c21896d1354","sourceNumber":47,"active":true,"points":[[1198.802,732.359],[1232.006,746.842],[1183.391,858.301],[1150.186,843.818]],"labelX":1178.235,"labelY":823.234,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"f0d5e851-bbd7-46b9-bae3-5e17a45f06e2","sourceNumber":48,"active":true,"points":[[1232.006,746.842],[1265.211,761.326],[1216.596,872.784],[1183.391,858.301]],"labelX":1211.48,"labelY":837.794,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"9e10a3bf-a875-408e-8ff5-e52149e6ffa6","sourceNumber":49,"active":true,"points":[[1265.211,761.326],[1298.416,775.809],[1249.8,887.268],[1216.596,872.784]],"labelX":1244.6,"labelY":852.194,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"be5db3d8-dd82-4c77-a574-bfb7613d9111","sourceNumber":50,"active":true,"points":[[579.818,627.657],[613.077,642.164],[536.538,817.642],[501.857,806.394]],"labelX":585.204,"labelY":661.874,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"54228d64-d921-4a18-8ee8-702e63430910","sourceNumber":51,"active":true,"points":[[613.077,642.164],[646.337,656.671],[571.219,828.89],[536.538,817.642]],"labelX":618.011,"labelY":676.394,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"24306018-118f-477c-94c0-83f088835380","sourceNumber":52,"active":true,"points":[[646.337,656.671],[679.596,671.178],[605.9,840.137],[571.219,828.89]],"labelX":652.259,"labelY":691.034,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"b49cc49e-0fff-4b09-8c92-6b5e1bf0e6b7","sourceNumber":53,"active":true,"points":[[679.596,671.178],[712.856,685.685],[640.582,851.385],[605.9,840.137]],"labelX":685.059,"labelY":705.319,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"a7958ed2-1da0-4f7f-85ab-e54ca2941905","sourceNumber":54,"active":true,"points":[[712.856,685.685],[746.116,700.192],[675.263,862.633],[640.582,851.385]],"labelX":717.924,"labelY":719.609,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"c0fd311d-fcdc-49a1-8b88-87b5d20c9729","sourceNumber":55,"active":true,"points":[[746.116,700.192],[779.375,714.699],[709.944,873.88],[675.263,862.633]],"labelX":751.444,"labelY":734.299,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"2b219c87-36ff-47f0-ae74-8c89d96e5fd6","sourceNumber":56,"active":true,"points":[[779.375,714.699],[812.635,729.206],[744.625,885.128],[709.944,873.88]],"labelX":784.534,"labelY":748.634,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"3d76477c-33bc-4a4a-9af9-2501bf8d68aa","sourceNumber":57,"active":true,"points":[[812.635,729.206],[845.894,743.713],[779.307,896.375],[744.625,885.128]],"labelX":817.419,"labelY":763.094,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"bdc53c2b-327b-4bd4-aa89-95a14c2b17f0","sourceNumber":58,"active":true,"points":[[845.894,743.713],[879.154,758.221],[813.988,907.623],[779.307,896.375]],"labelX":850.904,"labelY":777.554,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"a95ebbd1-b350-4184-8dd1-a0abed8a4a58","sourceNumber":59,"active":true,"points":[[879.154,758.221],[912.413,772.728],[848.669,918.871],[813.988,907.623]],"labelX":884.384,"labelY":792.194,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"3561af09-5a4b-4f32-a162-794eeb965906","sourceNumber":60,"active":true,"points":[[912.413,772.728],[945.673,787.235],[883.35,930.118],[848.669,918.871]],"labelX":917.465,"labelY":806.594,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"47eaa440-eb4c-4c7c-aca4-d8e95f841b29","sourceNumber":61,"active":true,"points":[[945.673,787.235],[978.933,801.742],[918.032,941.366],[883.35,930.118]],"labelX":950.031,"labelY":821.114,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"59196353-78ed-434d-bd6e-6668c48281dc","sourceNumber":62,"active":true,"points":[[978.933,801.742],[1012.192,816.249],[952.713,952.614],[918.032,941.366]],"labelX":983.8,"labelY":835.514,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"80f17c1d-fd21-43a3-a8c7-d6c169c4310e","sourceNumber":63,"active":true,"points":[[1012.192,816.249],[1045.452,830.756],[987.394,963.861],[952.713,952.614]],"labelX":1017.08,"labelY":850.039,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"}],"context":[{"points":[[350.381,168.24],[1429.421,638.28],[1264.781,926.16],[1038.701,851.88],[996.221,966.36],[446.141,788.28],[425.141,640.44],[422.021,619.2],[406.061,519.12],[395.261,450.96],[373.301,298.56],[365.981,250.92]],"fill":"#edf2e7","stroke":"#bbc6b4","strokeWidth":1.3,"kind":"estate"},{"points":[[485.996,554.114],[1249.525,887.148],[1237.571,914.554],[579.818,627.657]],"kind":"road","fill":"#e1e5e8","stroke":"#c4cbd0"},{"points":[[280.0,110.0],[332.0,110.0],[449.0,788.0],[422.0,872.0],[397.0,869.0]],"kind":"road","fill":"#e1e5e8","stroke":"#c4cbd0"}],"labelFontSize":12,"unitStrokeWidth":1.2,"sourceUrl":"https://drive.google.com/file/d/1bQOc9iLw3sNg5fzskt_GiMSbF9UXoXSC/view","sourcePage":2,"geometryPolicy":"Exact numeric anchor centers are authoritative; parcel and road polygons are explicitly schematic display regions, not engineering/cadastral geometry.","approvedByRoot":true,"groups":[{"id":"overview","label":"Общий мастер-план","units":[{"id":"2c91d77b-3b2a-4076-884c-981775646f9c","sourceNumber":1,"active":false,"points":[[497.358,256.43],[530.56,270.912],[468.271,413.718],[435.069,399.236]],"labelX":503.385,"labelY":290.899,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"4800952e-715b-4e56-87da-c66761c57304","sourceNumber":2,"active":true,"points":[[530.56,270.912],[563.762,285.394],[501.473,428.2],[468.271,413.718]],"labelX":536.754,"labelY":305.299,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"f4b1f72d-3c66-4973-893a-c8c764f3038e","sourceNumber":3,"active":true,"points":[[563.762,285.394],[596.964,299.876],[534.675,442.682],[501.473,428.2]],"labelX":570.099,"labelY":319.879,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"c5f2cfe4-2ab5-46de-b44d-686544311ce8","sourceNumber":4,"active":true,"points":[[596.964,299.876],[630.166,314.358],[567.877,457.164],[534.675,442.682]],"labelX":603.059,"labelY":334.234,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"9852b7c9-f4ca-4ff3-a9a1-e00431332ae6","sourceNumber":5,"active":true,"points":[[630.166,314.358],[663.369,328.84],[601.08,471.646],[567.877,457.164]],"labelX":636.363,"labelY":348.858,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"3121f448-dc31-4607-9045-38139fb8e884","sourceNumber":6,"active":true,"points":[[663.369,328.84],[696.571,343.322],[634.282,486.129],[601.08,471.646]],"labelX":669.554,"labelY":363.194,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"f0de5523-9e9f-4df5-b5b2-c1abc82c41d3","sourceNumber":7,"active":true,"points":[[696.571,343.322],[729.773,357.804],[667.484,500.611],[634.282,486.129]],"labelX":702.724,"labelY":377.599,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"fa2c9db7-1226-42f2-8d7f-44a2b7866fcb","sourceNumber":8,"active":true,"points":[[729.773,357.804],[762.975,372.286],[700.686,515.093],[667.484,500.611]],"labelX":735.939,"labelY":392.114,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"ac550c3a-0bed-41a5-bee7-6e7eae78f236","sourceNumber":9,"active":true,"points":[[762.975,372.286],[796.177,386.768],[733.888,529.575],[700.686,515.093]],"labelX":769.064,"labelY":406.514,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"901ed4f0-d6b3-4412-a279-ce6a585c93cb","sourceNumber":10,"active":true,"points":[[796.177,386.768],[829.379,401.25],[767.09,544.057],[733.888,529.575]],"labelX":801.658,"labelY":420.674,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"e28cf795-fa10-4407-bf78-433835fb0660","sourceNumber":11,"active":true,"points":[[829.379,401.25],[862.581,415.732],[800.292,558.539],[767.09,544.057]],"labelX":834.225,"labelY":435.019,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"76f238a2-5e78-4426-ba1f-97b513c6a5dd","sourceNumber":12,"active":true,"points":[[862.581,415.732],[895.784,430.214],[833.495,573.021],[800.292,558.539]],"labelX":867.993,"labelY":449.539,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"f951735a-b59b-4c5d-941d-b46e6273d821","sourceNumber":13,"active":true,"points":[[895.784,430.214],[928.986,444.696],[866.697,587.503],[833.495,573.021]],"labelX":901.153,"labelY":463.999,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"f90e4169-81ef-47f8-8368-26314a181e37","sourceNumber":14,"active":true,"points":[[928.986,444.696],[962.188,459.178],[899.899,601.985],[866.697,587.503]],"labelX":934.378,"labelY":478.339,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"fba011c1-8dff-4695-a7af-2f55398a3686","sourceNumber":15,"active":true,"points":[[962.188,459.178],[995.39,473.66],[933.101,616.467],[899.899,601.985]],"labelX":967.538,"labelY":492.914,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"7b4df589-dc32-4a10-adee-867a15f13144","sourceNumber":16,"active":true,"points":[[995.39,473.66],[1028.592,488.142],[966.303,630.949],[933.101,616.467]],"labelX":1000.748,"labelY":507.314,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"57aef185-d4e6-4358-bbe7-5649365ad334","sourceNumber":17,"active":true,"points":[[1028.592,488.142],[1061.794,502.624],[999.505,645.431],[966.303,630.949]],"labelX":1033.873,"labelY":521.779,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"d8642595-59a8-4c5f-8522-2311d20da1cf","sourceNumber":18,"active":true,"points":[[1061.794,502.624],[1094.996,517.106],[1032.707,659.913],[999.505,645.431]],"labelX":1066.998,"labelY":536.234,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"c413f4f8-2136-4803-97e6-f7d1d494f4b0","sourceNumber":19,"active":true,"points":[[1094.996,517.106],[1128.199,531.588],[1065.91,674.395],[1032.707,659.913]],"labelX":1100.238,"labelY":550.634,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"dab1c9bf-3bcf-4d92-9c58-cbc2a285dfc3","sourceNumber":20,"active":true,"points":[[1128.199,531.588],[1161.401,546.07],[1099.112,688.877],[1065.91,674.395]],"labelX":1132.939,"labelY":565.154,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"a460b393-da43-4be4-b523-85c38ac80c2e","sourceNumber":21,"active":true,"points":[[1161.401,546.07],[1194.603,560.552],[1132.314,703.359],[1099.112,688.877]],"labelX":1165.506,"labelY":579.499,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"c8435b7e-6954-449d-992a-dc9f4753480e","sourceNumber":22,"active":true,"points":[[1194.603,560.552],[1227.805,575.034],[1165.516,717.841],[1132.314,703.359]],"labelX":1199.275,"labelY":594.019,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"3faa4ea1-93f6-4edf-b2d4-cdba0e559b9a","sourceNumber":23,"active":true,"points":[[1227.805,575.034],[1261.007,589.516],[1198.718,732.323],[1165.516,717.841]],"labelX":1232.434,"labelY":608.479,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"58022f6d-7fa0-42fe-aaeb-79dff66c2c7d","sourceNumber":24,"active":true,"points":[[1261.007,589.516],[1294.209,603.998],[1231.92,746.805],[1198.718,732.323]],"labelX":1265.66,"labelY":622.939,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"9ce37ffb-ae91-40fb-bbec-c405eb96f097","sourceNumber":25,"active":true,"points":[[1294.209,603.998],[1327.411,618.48],[1265.122,761.287],[1231.92,746.805]],"labelX":1298.82,"labelY":637.394,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"56e2733d-6f34-4b4a-ab57-5cc0fb41efde","sourceNumber":26,"active":true,"points":[[1327.411,618.48],[1360.614,632.962],[1298.325,775.769],[1265.122,761.287]],"labelX":1331.91,"labelY":651.794,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"9776991a-a571-4654-981b-61ff274556e8","sourceNumber":27,"active":false,"points":[[534.703,442.695],[567.908,457.178],[519.293,568.637],[486.088,554.154]],"labelX":514.954,"labelY":534.259,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"5201ef96-85cb-47d2-acb1-fc55a2fad768","sourceNumber":28,"active":true,"points":[[567.908,457.178],[601.113,471.661],[552.497,583.12],[519.293,568.637]],"labelX":548.198,"labelY":548.714,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"ad090135-519b-42d0-9233-d6b5c9371ca5","sourceNumber":29,"active":true,"points":[[601.113,471.661],[634.318,486.144],[585.702,597.603],[552.497,583.12]],"labelX":581.318,"labelY":563.234,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"55554f5f-9522-4f71-b7e4-81cb6ac5cfd4","sourceNumber":30,"active":true,"points":[[634.318,486.144],[667.523,500.628],[618.907,612.086],[585.702,597.603]],"labelX":614.604,"labelY":577.639,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"b16d7210-0ac9-49ec-9903-ddb5853eee91","sourceNumber":31,"active":true,"points":[[667.523,500.628],[700.728,515.111],[652.112,626.57],[618.907,612.086]],"labelX":647.051,"labelY":592.159,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"b97a004a-8d26-4b6a-91a5-6fc7d6405b7b","sourceNumber":32,"active":true,"points":[[700.728,515.111],[733.933,529.594],[685.317,641.053],[652.112,626.57]],"labelX":680.819,"labelY":606.559,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"cedc1ef2-799e-464e-ac21-beedfe3de768","sourceNumber":33,"active":true,"points":[[733.933,529.594],[767.138,544.077],[718.522,655.536],[685.317,641.053]],"labelX":714.099,"labelY":620.959,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"4a5356e3-a84b-4922-9575-8405a0a6115c","sourceNumber":34,"active":true,"points":[[767.138,544.077],[800.343,558.561],[751.727,670.019],[718.522,655.536]],"labelX":747.204,"labelY":635.479,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"570573ec-7400-442a-ade8-fdaed1a255f0","sourceNumber":35,"active":true,"points":[[800.343,558.561],[833.548,573.044],[784.932,684.503],[751.727,670.019]],"labelX":780.484,"labelY":649.879,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"6e202a5f-5983-4fbc-a07d-82ab8b6bb990","sourceNumber":36,"active":true,"points":[[833.548,573.044],[866.752,587.527],[818.137,698.986],[784.932,684.503]],"labelX":813.574,"labelY":664.399,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"2a721065-2831-4d4d-85e9-219c996cce04","sourceNumber":37,"active":true,"points":[[866.752,587.527],[899.957,602.01],[851.342,713.469],[818.137,698.986]],"labelX":846.699,"labelY":678.799,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"4e3efe58-3808-4389-8b40-d88363034170","sourceNumber":38,"active":true,"points":[[899.957,602.01],[933.162,616.493],[884.547,727.952],[851.342,713.469]],"labelX":879.944,"labelY":693.319,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"6152d99c-064a-45d2-b7f4-d278110eaf0b","sourceNumber":39,"active":true,"points":[[933.162,616.493],[966.367,630.977],[917.751,742.435],[884.547,727.952]],"labelX":913.064,"labelY":707.719,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"c0a14b7c-8ee1-44c5-ade0-eeefb81d0173","sourceNumber":40,"active":true,"points":[[966.367,630.977],[999.572,645.46],[950.956,756.919],[917.751,742.435]],"labelX":946.019,"labelY":722.114,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"0ab79d34-86d6-4850-9bbf-01bf77af5309","sourceNumber":41,"active":true,"points":[[999.572,645.46],[1032.777,659.943],[984.161,771.402],[950.956,756.919]],"labelX":978.586,"labelY":736.579,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"9d0aeb00-d3de-4a1b-a959-9c1d9020b262","sourceNumber":42,"active":true,"points":[[1032.777,659.943],[1065.982,674.426],[1017.366,785.885],[984.161,771.402]],"labelX":1012.354,"labelY":750.979,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"890d8307-0845-4210-baf4-68f0e04bca51","sourceNumber":43,"active":true,"points":[[1065.982,674.426],[1099.187,688.91],[1050.571,800.368],[1017.366,785.885]],"labelX":1045.634,"labelY":765.559,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"9619e340-ab83-4512-a12c-858f9b053b06","sourceNumber":44,"active":true,"points":[[1099.187,688.91],[1132.392,703.393],[1083.776,814.852],[1050.571,800.368]],"labelX":1078.739,"labelY":779.914,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"4c03fb21-ad55-476d-b3bd-c680bc936e8c","sourceNumber":45,"active":true,"points":[[1132.392,703.393],[1165.597,717.876],[1116.981,829.335],[1083.776,814.852]],"labelX":1111.899,"labelY":794.369,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"a861d1d5-ecb8-4164-af7e-c89cf5d05546","sourceNumber":46,"active":true,"points":[[1165.597,717.876],[1198.802,732.359],[1150.186,843.818],[1116.981,829.335]],"labelX":1145.11,"labelY":808.874,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"72318d56-c632-44aa-b63c-2c21896d1354","sourceNumber":47,"active":true,"points":[[1198.802,732.359],[1232.006,746.842],[1183.391,858.301],[1150.186,843.818]],"labelX":1178.235,"labelY":823.234,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"f0d5e851-bbd7-46b9-bae3-5e17a45f06e2","sourceNumber":48,"active":true,"points":[[1232.006,746.842],[1265.211,761.326],[1216.596,872.784],[1183.391,858.301]],"labelX":1211.48,"labelY":837.794,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"9e10a3bf-a875-408e-8ff5-e52149e6ffa6","sourceNumber":49,"active":true,"points":[[1265.211,761.326],[1298.416,775.809],[1249.8,887.268],[1216.596,872.784]],"labelX":1244.6,"labelY":852.194,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"be5db3d8-dd82-4c77-a574-bfb7613d9111","sourceNumber":50,"active":true,"points":[[579.818,627.657],[613.077,642.164],[536.538,817.642],[501.857,806.394]],"labelX":585.204,"labelY":661.874,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"54228d64-d921-4a18-8ee8-702e63430910","sourceNumber":51,"active":true,"points":[[613.077,642.164],[646.337,656.671],[571.219,828.89],[536.538,817.642]],"labelX":618.011,"labelY":676.394,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"24306018-118f-477c-94c0-83f088835380","sourceNumber":52,"active":true,"points":[[646.337,656.671],[679.596,671.178],[605.9,840.137],[571.219,828.89]],"labelX":652.259,"labelY":691.034,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"b49cc49e-0fff-4b09-8c92-6b5e1bf0e6b7","sourceNumber":53,"active":true,"points":[[679.596,671.178],[712.856,685.685],[640.582,851.385],[605.9,840.137]],"labelX":685.059,"labelY":705.319,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"a7958ed2-1da0-4f7f-85ab-e54ca2941905","sourceNumber":54,"active":true,"points":[[712.856,685.685],[746.116,700.192],[675.263,862.633],[640.582,851.385]],"labelX":717.924,"labelY":719.609,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"c0fd311d-fcdc-49a1-8b88-87b5d20c9729","sourceNumber":55,"active":true,"points":[[746.116,700.192],[779.375,714.699],[709.944,873.88],[675.263,862.633]],"labelX":751.444,"labelY":734.299,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"2b219c87-36ff-47f0-ae74-8c89d96e5fd6","sourceNumber":56,"active":true,"points":[[779.375,714.699],[812.635,729.206],[744.625,885.128],[709.944,873.88]],"labelX":784.534,"labelY":748.634,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"3d76477c-33bc-4a4a-9af9-2501bf8d68aa","sourceNumber":57,"active":true,"points":[[812.635,729.206],[845.894,743.713],[779.307,896.375],[744.625,885.128]],"labelX":817.419,"labelY":763.094,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"bdc53c2b-327b-4bd4-aa89-95a14c2b17f0","sourceNumber":58,"active":true,"points":[[845.894,743.713],[879.154,758.221],[813.988,907.623],[779.307,896.375]],"labelX":850.904,"labelY":777.554,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"a95ebbd1-b350-4184-8dd1-a0abed8a4a58","sourceNumber":59,"active":true,"points":[[879.154,758.221],[912.413,772.728],[848.669,918.871],[813.988,907.623]],"labelX":884.384,"labelY":792.194,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"3561af09-5a4b-4f32-a162-794eeb965906","sourceNumber":60,"active":true,"points":[[912.413,772.728],[945.673,787.235],[883.35,930.118],[848.669,918.871]],"labelX":917.465,"labelY":806.594,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"47eaa440-eb4c-4c7c-aca4-d8e95f841b29","sourceNumber":61,"active":true,"points":[[945.673,787.235],[978.933,801.742],[918.032,941.366],[883.35,930.118]],"labelX":950.031,"labelY":821.114,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"59196353-78ed-434d-bd6e-6668c48281dc","sourceNumber":62,"active":true,"points":[[978.933,801.742],[1012.192,816.249],[952.713,952.614],[918.032,941.366]],"labelX":983.8,"labelY":835.514,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"},{"id":"80f17c1d-fd21-43a3-a8c7-d6c169c4310e","sourceNumber":63,"active":true,"points":[[1012.192,816.249],[1045.452,830.756],[987.394,963.861],[952.713,952.614]],"labelX":1017.08,"labelY":850.039,"polygonPrecision":"schematic lane parcel from actual CAD row extents and numeric anchor order; not surveyed/legal boundary"}],"sourceUrl":"https://drive.google.com/file/d/1bQOc9iLw3sNg5fzskt_GiMSbF9UXoXSC/view","geometryPolicy":"Exact numeric anchor centers are authoritative; parcel and road polygons are explicitly schematic display regions, not engineering/cadastral geometry."}],"defaultGroup":"overview"},"f8bf8d3c-0c54-462e-89f4-d526c7ddfc5c":{"viewBox":[40,30,930,720],"units":[{"id":"5a66007f-f819-49ba-a40d-e5c2d23be76e","sourceNumber":7,"active":true,"points":[[127,98],[243,98],[243,202],[127,202]],"labelX":185,"labelY":150},{"id":"ef0e153d-e742-4080-a414-a5f48fd7ec98","sourceNumber":8,"active":true,"points":[[277,98],[393,98],[393,202],[277,202]],"labelX":335,"labelY":150},{"id":"052495ee-261b-4d98-aadf-636a8dd22407","sourceNumber":9,"active":true,"points":[[427,98],[543,98],[543,202],[427,202]],"labelX":485,"labelY":150},{"id":"d1d39c73-a92e-4140-9170-dc9c3fa5e154","sourceNumber":10,"active":true,"points":[[577,98],[693,98],[693,202],[577,202]],"labelX":635,"labelY":150},{"id":"cd35a2e8-5fa3-4554-8549-19cdc68d525a","sourceNumber":6,"active":true,"points":[[127,278],[243,278],[243,382],[127,382]],"labelX":185,"labelY":330},{"id":"c8319080-aafa-4f5c-bfc2-69eb4e6ccbae","sourceNumber":5,"active":true,"points":[[127,463],[243,463],[243,567],[127,567]],"labelX":185,"labelY":515},{"id":"aee1e0bc-3cd7-486a-bd4e-9451af20fbdf","sourceNumber":4,"active":true,"points":[[277,463],[393,463],[393,567],[277,567]],"labelX":335,"labelY":515},{"id":"b5d1efa2-374b-4502-a03a-b21400b86a91","sourceNumber":3,"active":true,"points":[[427,463],[543,463],[543,567],[427,567]],"labelX":485,"labelY":515},{"id":"914a8fba-07e6-4456-ad9d-5f54bea377aa","sourceNumber":2,"active":true,"points":[[577,463],[693,463],[693,567],[577,567]],"labelX":635,"labelY":515},{"id":"b9ab520c-db1e-416c-bec9-e623e701bb38","sourceNumber":1,"active":true,"points":[[727,463],[843,463],[843,567],[727,567]],"labelX":785,"labelY":515}],"context":[{"kind":"estate","d":"M80 65 L930 80 L900 680 L88 660 Z","fill":"#edf2e7","stroke":"#bbc6b4","strokeWidth":2},{"kind":"walkway","d":"M110 387 L895 387 L895 430 L110 430 Z","fill":"#e1e5e8","stroke":"#c4cbd0","strokeWidth":1},{"kind":"garden","d":"M145 92 L890 100 L890 122 L145 114 Z","fill":"#d8e8d0","stroke":"#c3d5bd","strokeWidth":1},{"kind":"garden","points":[[275,278],[355,278],[355,296],[275,296]],"fill":"#d8e8d0","stroke":"#c3d5bd","strokeWidth":1},{"kind":"garden","points":[[440,278],[520,278],[520,296],[440,296]],"fill":"#d8e8d0","stroke":"#c3d5bd","strokeWidth":1},{"kind":"garden","points":[[605,278],[685,278],[685,296],[605,296]],"fill":"#d8e8d0","stroke":"#c3d5bd","strokeWidth":1},{"kind":"garden","points":[[770,278],[850,278],[850,296],[770,296]],"fill":"#d8e8d0","stroke":"#c3d5bd","strokeWidth":1},{"kind":"garden","points":[[275,600],[355,600],[355,618],[275,618]],"fill":"#d8e8d0","stroke":"#c3d5bd","strokeWidth":1},{"kind":"garden","points":[[440,600],[520,600],[520,618],[440,618]],"fill":"#d8e8d0","stroke":"#c3d5bd","strokeWidth":1},{"kind":"garden","points":[[605,600],[685,600],[685,618],[605,618]],"fill":"#d8e8d0","stroke":"#c3d5bd","strokeWidth":1},{"kind":"garden","points":[[770,600],[850,600],[850,618],[770,618]],"fill":"#d8e8d0","stroke":"#c3d5bd","strokeWidth":1}],"labelFontSize":18,"unitStrokeWidth":2,"sourceUrl":"https://drive.google.com/file/d/1bHc-jDzuFGqRH-rCZMqzB1TzhGgZ9aE3/view","sourcePage":1,"geometryPolicy":"Схема показывает взаимное расположение и номера согласно источнику «Unit numbering.jpg», раздел «Нумерация должна быть». Контуры участков условные; исходный генеральный план доступен по ссылке.","geometryEvidenceUrl":"https://drive.google.com/file/d/1yc6Cm_b4ZIoN1D0n4q1K_aJWV-svsOR4/view","groups":[{"id":"overview","label":"Общий мастер-план","units":[{"id":"5a66007f-f819-49ba-a40d-e5c2d23be76e","sourceNumber":7,"active":true,"points":[[127,98],[243,98],[243,202],[127,202]],"labelX":185,"labelY":150},{"id":"ef0e153d-e742-4080-a414-a5f48fd7ec98","sourceNumber":8,"active":true,"points":[[277,98],[393,98],[393,202],[277,202]],"labelX":335,"labelY":150},{"id":"052495ee-261b-4d98-aadf-636a8dd22407","sourceNumber":9,"active":true,"points":[[427,98],[543,98],[543,202],[427,202]],"labelX":485,"labelY":150},{"id":"d1d39c73-a92e-4140-9170-dc9c3fa5e154","sourceNumber":10,"active":true,"points":[[577,98],[693,98],[693,202],[577,202]],"labelX":635,"labelY":150},{"id":"cd35a2e8-5fa3-4554-8549-19cdc68d525a","sourceNumber":6,"active":true,"points":[[127,278],[243,278],[243,382],[127,382]],"labelX":185,"labelY":330},{"id":"c8319080-aafa-4f5c-bfc2-69eb4e6ccbae","sourceNumber":5,"active":true,"points":[[127,463],[243,463],[243,567],[127,567]],"labelX":185,"labelY":515},{"id":"aee1e0bc-3cd7-486a-bd4e-9451af20fbdf","sourceNumber":4,"active":true,"points":[[277,463],[393,463],[393,567],[277,567]],"labelX":335,"labelY":515},{"id":"b5d1efa2-374b-4502-a03a-b21400b86a91","sourceNumber":3,"active":true,"points":[[427,463],[543,463],[543,567],[427,567]],"labelX":485,"labelY":515},{"id":"914a8fba-07e6-4456-ad9d-5f54bea377aa","sourceNumber":2,"active":true,"points":[[577,463],[693,463],[693,567],[577,567]],"labelX":635,"labelY":515},{"id":"b9ab520c-db1e-416c-bec9-e623e701bb38","sourceNumber":1,"active":true,"points":[[727,463],[843,463],[843,567],[727,567]],"labelX":785,"labelY":515}],"sourceUrl":"https://drive.google.com/file/d/1bHc-jDzuFGqRH-rCZMqzB1TzhGgZ9aE3/view","geometryPolicy":"Схема показывает взаимное расположение и номера согласно источнику «Unit numbering.jpg», раздел «Нумерация должна быть». Контуры участков условные; исходный генеральный план доступен по ссылке."}],"defaultGroup":"overview"},"18b942aa-cf04-4355-9e75-be1a2f9bb36b":{"viewBox":[0,0,1191,842],"units":[{"id":"0925a5f1-ec9e-4818-a8d0-b64751e7fb72","sourceNumber":3,"active":true,"points":[[754.42,551.58],[763.92,561.08],[754.42,570.58],[744.92,561.08]],"labelX":754.42,"labelY":561.08},{"id":"1f866bda-87a1-4f49-a6db-f0c1c3767abd","sourceNumber":1,"active":true,"points":[[781.64,551.58],[791.14,561.08],[781.64,570.58],[772.14,561.08]],"labelX":781.64,"labelY":561.08},{"id":"6ab50fe2-8c7b-4f18-8aae-4f5bd63e4d91","sourceNumber":5,"active":true,"points":[[726.6,546.03],[736.1,555.53],[726.6,565.03],[717.1,555.53]],"labelX":726.6,"labelY":555.53},{"id":"107f70c8-6a9c-4125-b777-c10f211d106c","sourceNumber":7,"active":true,"points":[[699.16,541.59],[708.66,551.09],[699.16,560.59],[689.66,551.09]],"labelX":699.16,"labelY":551.09},{"id":"fe1d792f-9f24-4c69-bc22-6a2fa8d89e90","sourceNumber":9,"active":true,"points":[[671.34,546.9],[680.84,556.4],[671.34,565.9],[661.84,556.4]],"labelX":671.34,"labelY":556.4},{"id":"190f318d-3159-4598-8bcb-52cdf05e5c89","sourceNumber":11,"active":true,"points":[[634.52,551.58],[644.02,561.08],[634.52,570.58],[625.02,561.08]],"labelX":634.52,"labelY":561.08},{"id":"1cf21b72-175c-40f9-b81a-ac719d57c3da","sourceNumber":13,"active":true,"points":[[607.65,554.61],[617.15,564.11],[607.65,573.61],[598.15,564.11]],"labelX":607.65,"labelY":564.11},{"id":"5b1cdc90-21cc-4c32-b029-b6d6fd44f9e9","sourceNumber":15,"active":true,"points":[[579.91,551.67],[589.41,561.17],[579.91,570.67],[570.41,561.17]],"labelX":579.91,"labelY":561.17},{"id":"eb3b07d2-2e50-4c37-a9bb-78624229f6dd","sourceNumber":23,"active":true,"points":[[460.22,548.13],[469.72,557.63],[460.22,567.13],[450.72,557.63]],"labelX":460.22,"labelY":557.63},{"id":"065021b8-48ab-4b40-9091-2e7339582a3c","sourceNumber":21,"active":true,"points":[[487.17,548.11],[496.67,557.61],[487.17,567.11],[477.67,557.61]],"labelX":487.17,"labelY":557.61},{"id":"dc4cdece-c513-4725-b15f-9c4edf3949e0","sourceNumber":19,"active":true,"points":[[515.9,548.13],[525.4,557.63],[515.9,567.13],[506.4,557.63]],"labelX":515.9,"labelY":557.63},{"id":"1a0676f1-1c20-4d97-af7c-5bd7298c3fb5","sourceNumber":17,"active":true,"points":[[552.24,548.22],[561.74,557.72],[552.24,567.22],[542.74,557.72]],"labelX":552.24,"labelY":557.72},{"id":"2743c2a1-57bf-49e7-9d39-d8f172792a42","sourceNumber":25,"active":true,"points":[[432.6,553.86],[442.1,563.36],[432.6,572.86],[423.1,563.36]],"labelX":432.6,"labelY":563.36},{"id":"375e7d7e-8dda-4163-a59a-c415fb4cc4a5","sourceNumber":31,"active":true,"points":[[340.21,548.19],[349.71,557.69],[340.21,567.19],[330.71,557.69]],"labelX":340.21,"labelY":557.69},{"id":"1a183327-2fcb-4e0e-86a9-f743ecd8bf9a","sourceNumber":29,"active":true,"points":[[368.59,548.13],[378.09,557.63],[368.59,567.13],[359.09,557.63]],"labelX":368.59,"labelY":557.63},{"id":"43545adb-29e4-45f1-a008-bd73b34d7f68","sourceNumber":27,"active":true,"points":[[396.41,548.16],[405.91,557.66],[396.41,567.16],[386.91,557.66]],"labelX":396.41,"labelY":557.66},{"id":"84d3460b-84c4-497a-b88a-dd950c827dfa","sourceNumber":37,"active":true,"points":[[250.33,551.58],[259.83,561.08],[250.33,570.58],[240.83,561.08]],"labelX":250.33,"labelY":561.08},{"id":"44a5068b-cd1a-4266-b6b3-f7a200a9b44e","sourceNumber":35,"active":true,"points":[[277.96,551.58],[287.46,561.08],[277.96,570.58],[268.46,561.08]],"labelX":277.96,"labelY":561.08},{"id":"0ee93a0a-ba7a-4456-a29a-f65ee22d5627","sourceNumber":33,"active":true,"points":[[305.74,551.58],[315.24,561.08],[305.74,570.58],[296.24,561.08]],"labelX":305.74,"labelY":561.08},{"id":"975d3b1c-63b6-48ed-a082-52bfdcdcbe53","sourceNumber":39,"active":true,"points":[[222.47,554.4],[231.97,563.9],[222.47,573.4],[212.97,563.9]],"labelX":222.47,"labelY":563.9},{"id":"3d5db987-17bb-4e62-b5d2-a7334ff679bf","sourceNumber":4,"active":true,"points":[[726.81,480.7],[736.31,490.2],[726.81,499.7],[717.31,490.2]],"labelX":726.81,"labelY":490.2},{"id":"c3dccc53-8fb2-40cf-bb67-a0ae317fd03e","sourceNumber":2,"active":true,"points":[[754.58,482.5],[764.08,492.0],[754.58,501.5],[745.08,492.0]],"labelX":754.58,"labelY":492.0},{"id":"9aa8e4ea-246b-47e1-8f97-8b3ea5c1d9da","sourceNumber":6,"active":true,"points":[[699.07,479.22],[708.57,488.72],[699.07,498.22],[689.57,488.72]],"labelX":699.07,"labelY":488.72},{"id":"66b276ac-2c61-4a13-b025-4e2a525db87a","sourceNumber":8,"active":true,"points":[[671.04,472.5],[680.54,482.0],[671.04,491.5],[661.54,482.0]],"labelX":671.04,"labelY":482.0},{"id":"14805afc-c076-42bd-b64d-79f1598bfdd5","sourceNumber":10,"active":true,"points":[[635.93,479.46],[645.43,488.96],[635.93,498.46],[626.43,488.96]],"labelX":635.93,"labelY":488.96},{"id":"1dc93a92-8876-4e23-a0d3-569cc2f9c72a","sourceNumber":12,"active":true,"points":[[608.22,482.55],[617.72,492.05],[608.22,501.55],[598.72,492.05]],"labelX":608.22,"labelY":492.05},{"id":"63a2ff85-eda2-4cf3-974d-35295e0ecde0","sourceNumber":14,"active":true,"points":[[580.73,485.86],[590.23,495.36],[580.73,504.86],[571.23,495.36]],"labelX":580.73,"labelY":495.36},{"id":"25860e40-7e92-4b8f-a27d-1cbbaa8890ea","sourceNumber":16,"active":true,"points":[[552.73,481.74],[562.23,491.24],[552.73,500.74],[543.23,491.24]],"labelX":552.73,"labelY":491.24},{"id":"97fa577f-937f-4943-a821-f4159c82508b","sourceNumber":22,"active":true,"points":[[460.07,435.16],[469.57,444.66],[460.07,454.16],[450.57,444.66]],"labelX":460.07,"labelY":444.66},{"id":"ed5aef54-7e68-4b2c-9e3b-b6421c5dd5a1","sourceNumber":20,"active":true,"points":[[487.85,435.21],[497.35,444.71],[487.85,454.21],[478.35,444.71]],"labelX":487.85,"labelY":444.71},{"id":"35f52117-f968-4dff-a48e-1d6a17208149","sourceNumber":18,"active":true,"points":[[515.91,433.02],[525.41,442.52],[515.91,452.02],[506.41,442.52]],"labelX":515.91,"labelY":442.52},{"id":"20dd7c82-535d-437c-8039-99091324987b","sourceNumber":24,"active":true,"points":[[432.45,429.46],[441.95,438.96],[432.45,448.46],[422.95,438.96]],"labelX":432.45,"labelY":438.96},{"id":"5d456f0d-1d87-44f4-ba1f-307c4510cff4","sourceNumber":26,"active":true,"points":[[396.01,435.21],[405.51,444.71],[396.01,454.21],[386.51,444.71]],"labelX":396.01,"labelY":444.71},{"id":"2dcba6a3-f6c4-4b31-8e18-04040c7ab612","sourceNumber":32,"active":true,"points":[[313.11,429.12],[322.61,438.62],[313.11,448.12],[303.61,438.62]],"labelX":313.11,"labelY":438.62},{"id":"f979c885-b772-4a80-af48-ef93b61e3eb8","sourceNumber":28,"active":true,"points":[[368.44,435.21],[377.94,444.71],[368.44,454.21],[358.94,444.71]],"labelX":368.44,"labelY":444.71},{"id":"80ff889d-0222-4051-8f84-9a874c24203c","sourceNumber":34,"active":true,"points":[[245.97,400.56],[255.47,410.06],[245.97,419.56],[236.47,410.06]],"labelX":245.97,"labelY":410.06},{"id":"961b3ad2-1700-45fa-8b9f-9f160b36f64b","sourceNumber":38,"active":true,"points":[[256.76,455.88],[266.26,465.38],[256.76,474.88],[247.26,465.38]],"labelX":256.76,"labelY":465.38},{"id":"c7a6bf8a-3e3c-4b7f-854c-fd752a08f3db","sourceNumber":41,"active":true,"points":[[262.93,511.3],[272.43,520.8],[262.93,530.3],[253.43,520.8]],"labelX":262.93,"labelY":520.8},{"id":"e18a66b9-1b4f-4336-8e8f-e47f0bb9adb8","sourceNumber":36,"active":true,"points":[[259.84,483.77],[269.34,493.27],[259.84,502.77],[250.34,493.27]],"labelX":259.84,"labelY":493.27},{"id":"b982576e-1346-442f-9261-b6be315bc562","sourceNumber":40,"active":true,"points":[[253.8,428.36],[263.3,437.86],[253.8,447.36],[244.3,437.86]],"labelX":253.8,"labelY":437.86},{"id":"dd5ffe76-fcdd-4bc5-aeb6-4f49f3381e24","sourceNumber":30,"active":true,"points":[[340.78,435.24],[350.28,444.74],[340.78,454.24],[331.28,444.74]],"labelX":340.78,"labelY":444.74}],"context":[],"labelFontSize":10,"unitStrokeWidth":1.5,"sourceUrl":"https://drive.google.com/file/d/1gj4kHdZUi3cbUEQGFWDV-90JUInHIvm1/view","sourcePage":1,"geometryPolicy":"Расположение подписей всех 41 виллы и их соответствие юнитам подтверждены нумерованным планом (стр. 1). Цветные ромбы показывают точные точки подписей, а не границы участков. Апартаменты не входят в этот план; поэтажная схема доступна в ссылках карточек апартаментов.","defaultGroup":"overview","groups":[{"id":"overview","label":"Общий мастер-план","units":[{"id":"0925a5f1-ec9e-4818-a8d0-b64751e7fb72","sourceNumber":3,"active":true,"points":[[754.42,551.58],[763.92,561.08],[754.42,570.58],[744.92,561.08]],"labelX":754.42,"labelY":561.08},{"id":"1f866bda-87a1-4f49-a6db-f0c1c3767abd","sourceNumber":1,"active":true,"points":[[781.64,551.58],[791.14,561.08],[781.64,570.58],[772.14,561.08]],"labelX":781.64,"labelY":561.08},{"id":"6ab50fe2-8c7b-4f18-8aae-4f5bd63e4d91","sourceNumber":5,"active":true,"points":[[726.6,546.03],[736.1,555.53],[726.6,565.03],[717.1,555.53]],"labelX":726.6,"labelY":555.53},{"id":"107f70c8-6a9c-4125-b777-c10f211d106c","sourceNumber":7,"active":true,"points":[[699.16,541.59],[708.66,551.09],[699.16,560.59],[689.66,551.09]],"labelX":699.16,"labelY":551.09},{"id":"fe1d792f-9f24-4c69-bc22-6a2fa8d89e90","sourceNumber":9,"active":true,"points":[[671.34,546.9],[680.84,556.4],[671.34,565.9],[661.84,556.4]],"labelX":671.34,"labelY":556.4},{"id":"190f318d-3159-4598-8bcb-52cdf05e5c89","sourceNumber":11,"active":true,"points":[[634.52,551.58],[644.02,561.08],[634.52,570.58],[625.02,561.08]],"labelX":634.52,"labelY":561.08},{"id":"1cf21b72-175c-40f9-b81a-ac719d57c3da","sourceNumber":13,"active":true,"points":[[607.65,554.61],[617.15,564.11],[607.65,573.61],[598.15,564.11]],"labelX":607.65,"labelY":564.11},{"id":"5b1cdc90-21cc-4c32-b029-b6d6fd44f9e9","sourceNumber":15,"active":true,"points":[[579.91,551.67],[589.41,561.17],[579.91,570.67],[570.41,561.17]],"labelX":579.91,"labelY":561.17},{"id":"eb3b07d2-2e50-4c37-a9bb-78624229f6dd","sourceNumber":23,"active":true,"points":[[460.22,548.13],[469.72,557.63],[460.22,567.13],[450.72,557.63]],"labelX":460.22,"labelY":557.63},{"id":"065021b8-48ab-4b40-9091-2e7339582a3c","sourceNumber":21,"active":true,"points":[[487.17,548.11],[496.67,557.61],[487.17,567.11],[477.67,557.61]],"labelX":487.17,"labelY":557.61},{"id":"dc4cdece-c513-4725-b15f-9c4edf3949e0","sourceNumber":19,"active":true,"points":[[515.9,548.13],[525.4,557.63],[515.9,567.13],[506.4,557.63]],"labelX":515.9,"labelY":557.63},{"id":"1a0676f1-1c20-4d97-af7c-5bd7298c3fb5","sourceNumber":17,"active":true,"points":[[552.24,548.22],[561.74,557.72],[552.24,567.22],[542.74,557.72]],"labelX":552.24,"labelY":557.72},{"id":"2743c2a1-57bf-49e7-9d39-d8f172792a42","sourceNumber":25,"active":true,"points":[[432.6,553.86],[442.1,563.36],[432.6,572.86],[423.1,563.36]],"labelX":432.6,"labelY":563.36},{"id":"375e7d7e-8dda-4163-a59a-c415fb4cc4a5","sourceNumber":31,"active":true,"points":[[340.21,548.19],[349.71,557.69],[340.21,567.19],[330.71,557.69]],"labelX":340.21,"labelY":557.69},{"id":"1a183327-2fcb-4e0e-86a9-f743ecd8bf9a","sourceNumber":29,"active":true,"points":[[368.59,548.13],[378.09,557.63],[368.59,567.13],[359.09,557.63]],"labelX":368.59,"labelY":557.63},{"id":"43545adb-29e4-45f1-a008-bd73b34d7f68","sourceNumber":27,"active":true,"points":[[396.41,548.16],[405.91,557.66],[396.41,567.16],[386.91,557.66]],"labelX":396.41,"labelY":557.66},{"id":"84d3460b-84c4-497a-b88a-dd950c827dfa","sourceNumber":37,"active":true,"points":[[250.33,551.58],[259.83,561.08],[250.33,570.58],[240.83,561.08]],"labelX":250.33,"labelY":561.08},{"id":"44a5068b-cd1a-4266-b6b3-f7a200a9b44e","sourceNumber":35,"active":true,"points":[[277.96,551.58],[287.46,561.08],[277.96,570.58],[268.46,561.08]],"labelX":277.96,"labelY":561.08},{"id":"0ee93a0a-ba7a-4456-a29a-f65ee22d5627","sourceNumber":33,"active":true,"points":[[305.74,551.58],[315.24,561.08],[305.74,570.58],[296.24,561.08]],"labelX":305.74,"labelY":561.08},{"id":"975d3b1c-63b6-48ed-a082-52bfdcdcbe53","sourceNumber":39,"active":true,"points":[[222.47,554.4],[231.97,563.9],[222.47,573.4],[212.97,563.9]],"labelX":222.47,"labelY":563.9},{"id":"3d5db987-17bb-4e62-b5d2-a7334ff679bf","sourceNumber":4,"active":true,"points":[[726.81,480.7],[736.31,490.2],[726.81,499.7],[717.31,490.2]],"labelX":726.81,"labelY":490.2},{"id":"c3dccc53-8fb2-40cf-bb67-a0ae317fd03e","sourceNumber":2,"active":true,"points":[[754.58,482.5],[764.08,492.0],[754.58,501.5],[745.08,492.0]],"labelX":754.58,"labelY":492.0},{"id":"9aa8e4ea-246b-47e1-8f97-8b3ea5c1d9da","sourceNumber":6,"active":true,"points":[[699.07,479.22],[708.57,488.72],[699.07,498.22],[689.57,488.72]],"labelX":699.07,"labelY":488.72},{"id":"66b276ac-2c61-4a13-b025-4e2a525db87a","sourceNumber":8,"active":true,"points":[[671.04,472.5],[680.54,482.0],[671.04,491.5],[661.54,482.0]],"labelX":671.04,"labelY":482.0},{"id":"14805afc-c076-42bd-b64d-79f1598bfdd5","sourceNumber":10,"active":true,"points":[[635.93,479.46],[645.43,488.96],[635.93,498.46],[626.43,488.96]],"labelX":635.93,"labelY":488.96},{"id":"1dc93a92-8876-4e23-a0d3-569cc2f9c72a","sourceNumber":12,"active":true,"points":[[608.22,482.55],[617.72,492.05],[608.22,501.55],[598.72,492.05]],"labelX":608.22,"labelY":492.05},{"id":"63a2ff85-eda2-4cf3-974d-35295e0ecde0","sourceNumber":14,"active":true,"points":[[580.73,485.86],[590.23,495.36],[580.73,504.86],[571.23,495.36]],"labelX":580.73,"labelY":495.36},{"id":"25860e40-7e92-4b8f-a27d-1cbbaa8890ea","sourceNumber":16,"active":true,"points":[[552.73,481.74],[562.23,491.24],[552.73,500.74],[543.23,491.24]],"labelX":552.73,"labelY":491.24},{"id":"97fa577f-937f-4943-a821-f4159c82508b","sourceNumber":22,"active":true,"points":[[460.07,435.16],[469.57,444.66],[460.07,454.16],[450.57,444.66]],"labelX":460.07,"labelY":444.66},{"id":"ed5aef54-7e68-4b2c-9e3b-b6421c5dd5a1","sourceNumber":20,"active":true,"points":[[487.85,435.21],[497.35,444.71],[487.85,454.21],[478.35,444.71]],"labelX":487.85,"labelY":444.71},{"id":"35f52117-f968-4dff-a48e-1d6a17208149","sourceNumber":18,"active":true,"points":[[515.91,433.02],[525.41,442.52],[515.91,452.02],[506.41,442.52]],"labelX":515.91,"labelY":442.52},{"id":"20dd7c82-535d-437c-8039-99091324987b","sourceNumber":24,"active":true,"points":[[432.45,429.46],[441.95,438.96],[432.45,448.46],[422.95,438.96]],"labelX":432.45,"labelY":438.96},{"id":"5d456f0d-1d87-44f4-ba1f-307c4510cff4","sourceNumber":26,"active":true,"points":[[396.01,435.21],[405.51,444.71],[396.01,454.21],[386.51,444.71]],"labelX":396.01,"labelY":444.71},{"id":"2dcba6a3-f6c4-4b31-8e18-04040c7ab612","sourceNumber":32,"active":true,"points":[[313.11,429.12],[322.61,438.62],[313.11,448.12],[303.61,438.62]],"labelX":313.11,"labelY":438.62},{"id":"f979c885-b772-4a80-af48-ef93b61e3eb8","sourceNumber":28,"active":true,"points":[[368.44,435.21],[377.94,444.71],[368.44,454.21],[358.94,444.71]],"labelX":368.44,"labelY":444.71},{"id":"80ff889d-0222-4051-8f84-9a874c24203c","sourceNumber":34,"active":true,"points":[[245.97,400.56],[255.47,410.06],[245.97,419.56],[236.47,410.06]],"labelX":245.97,"labelY":410.06},{"id":"961b3ad2-1700-45fa-8b9f-9f160b36f64b","sourceNumber":38,"active":true,"points":[[256.76,455.88],[266.26,465.38],[256.76,474.88],[247.26,465.38]],"labelX":256.76,"labelY":465.38},{"id":"c7a6bf8a-3e3c-4b7f-854c-fd752a08f3db","sourceNumber":41,"active":true,"points":[[262.93,511.3],[272.43,520.8],[262.93,530.3],[253.43,520.8]],"labelX":262.93,"labelY":520.8},{"id":"e18a66b9-1b4f-4336-8e8f-e47f0bb9adb8","sourceNumber":36,"active":true,"points":[[259.84,483.77],[269.34,493.27],[259.84,502.77],[250.34,493.27]],"labelX":259.84,"labelY":493.27},{"id":"b982576e-1346-442f-9261-b6be315bc562","sourceNumber":40,"active":true,"points":[[253.8,428.36],[263.3,437.86],[253.8,447.36],[244.3,437.86]],"labelX":253.8,"labelY":437.86},{"id":"dd5ffe76-fcdd-4bc5-aeb6-4f49f3381e24","sourceNumber":30,"active":true,"points":[[340.78,435.24],[350.28,444.74],[340.78,454.24],[331.28,444.74]],"labelX":340.78,"labelY":444.74}],"sourceUrl":"https://drive.google.com/file/d/1gj4kHdZUi3cbUEQGFWDV-90JUInHIvm1/view","summaryLabel":"Общий план · 41 вилла и объекты, обозначенные в исходном плане","geometryPolicy":"Общий план из источника. Все 41 вилла сопоставлены с карточками; апартаменты показаны отдельным разделом. Обозначение A в легенде источника — Commerce, не подтверждённая поштучная схема 33 апартаментов.","buildings":[{"points":[[767,426],[825,422],[836,521],[770,523]],"labelX":799.5,"labelY":473.0,"label":"A · Commerce"},{"points":[[796,545],[883,547],[889,617],[797,621]],"labelX":841.25,"labelY":582.5,"label":"A · Commerce"}]},{"id":"villas","label":"Виллы · 41","units":[{"id":"0925a5f1-ec9e-4818-a8d0-b64751e7fb72","sourceNumber":3,"active":true,"points":[[754.42,551.58],[763.92,561.08],[754.42,570.58],[744.92,561.08]],"labelX":754.42,"labelY":561.08},{"id":"1f866bda-87a1-4f49-a6db-f0c1c3767abd","sourceNumber":1,"active":true,"points":[[781.64,551.58],[791.14,561.08],[781.64,570.58],[772.14,561.08]],"labelX":781.64,"labelY":561.08},{"id":"6ab50fe2-8c7b-4f18-8aae-4f5bd63e4d91","sourceNumber":5,"active":true,"points":[[726.6,546.03],[736.1,555.53],[726.6,565.03],[717.1,555.53]],"labelX":726.6,"labelY":555.53},{"id":"107f70c8-6a9c-4125-b777-c10f211d106c","sourceNumber":7,"active":true,"points":[[699.16,541.59],[708.66,551.09],[699.16,560.59],[689.66,551.09]],"labelX":699.16,"labelY":551.09},{"id":"fe1d792f-9f24-4c69-bc22-6a2fa8d89e90","sourceNumber":9,"active":true,"points":[[671.34,546.9],[680.84,556.4],[671.34,565.9],[661.84,556.4]],"labelX":671.34,"labelY":556.4},{"id":"190f318d-3159-4598-8bcb-52cdf05e5c89","sourceNumber":11,"active":true,"points":[[634.52,551.58],[644.02,561.08],[634.52,570.58],[625.02,561.08]],"labelX":634.52,"labelY":561.08},{"id":"1cf21b72-175c-40f9-b81a-ac719d57c3da","sourceNumber":13,"active":true,"points":[[607.65,554.61],[617.15,564.11],[607.65,573.61],[598.15,564.11]],"labelX":607.65,"labelY":564.11},{"id":"5b1cdc90-21cc-4c32-b029-b6d6fd44f9e9","sourceNumber":15,"active":true,"points":[[579.91,551.67],[589.41,561.17],[579.91,570.67],[570.41,561.17]],"labelX":579.91,"labelY":561.17},{"id":"eb3b07d2-2e50-4c37-a9bb-78624229f6dd","sourceNumber":23,"active":true,"points":[[460.22,548.13],[469.72,557.63],[460.22,567.13],[450.72,557.63]],"labelX":460.22,"labelY":557.63},{"id":"065021b8-48ab-4b40-9091-2e7339582a3c","sourceNumber":21,"active":true,"points":[[487.17,548.11],[496.67,557.61],[487.17,567.11],[477.67,557.61]],"labelX":487.17,"labelY":557.61},{"id":"dc4cdece-c513-4725-b15f-9c4edf3949e0","sourceNumber":19,"active":true,"points":[[515.9,548.13],[525.4,557.63],[515.9,567.13],[506.4,557.63]],"labelX":515.9,"labelY":557.63},{"id":"1a0676f1-1c20-4d97-af7c-5bd7298c3fb5","sourceNumber":17,"active":true,"points":[[552.24,548.22],[561.74,557.72],[552.24,567.22],[542.74,557.72]],"labelX":552.24,"labelY":557.72},{"id":"2743c2a1-57bf-49e7-9d39-d8f172792a42","sourceNumber":25,"active":true,"points":[[432.6,553.86],[442.1,563.36],[432.6,572.86],[423.1,563.36]],"labelX":432.6,"labelY":563.36},{"id":"375e7d7e-8dda-4163-a59a-c415fb4cc4a5","sourceNumber":31,"active":true,"points":[[340.21,548.19],[349.71,557.69],[340.21,567.19],[330.71,557.69]],"labelX":340.21,"labelY":557.69},{"id":"1a183327-2fcb-4e0e-86a9-f743ecd8bf9a","sourceNumber":29,"active":true,"points":[[368.59,548.13],[378.09,557.63],[368.59,567.13],[359.09,557.63]],"labelX":368.59,"labelY":557.63},{"id":"43545adb-29e4-45f1-a008-bd73b34d7f68","sourceNumber":27,"active":true,"points":[[396.41,548.16],[405.91,557.66],[396.41,567.16],[386.91,557.66]],"labelX":396.41,"labelY":557.66},{"id":"84d3460b-84c4-497a-b88a-dd950c827dfa","sourceNumber":37,"active":true,"points":[[250.33,551.58],[259.83,561.08],[250.33,570.58],[240.83,561.08]],"labelX":250.33,"labelY":561.08},{"id":"44a5068b-cd1a-4266-b6b3-f7a200a9b44e","sourceNumber":35,"active":true,"points":[[277.96,551.58],[287.46,561.08],[277.96,570.58],[268.46,561.08]],"labelX":277.96,"labelY":561.08},{"id":"0ee93a0a-ba7a-4456-a29a-f65ee22d5627","sourceNumber":33,"active":true,"points":[[305.74,551.58],[315.24,561.08],[305.74,570.58],[296.24,561.08]],"labelX":305.74,"labelY":561.08},{"id":"975d3b1c-63b6-48ed-a082-52bfdcdcbe53","sourceNumber":39,"active":true,"points":[[222.47,554.4],[231.97,563.9],[222.47,573.4],[212.97,563.9]],"labelX":222.47,"labelY":563.9},{"id":"3d5db987-17bb-4e62-b5d2-a7334ff679bf","sourceNumber":4,"active":true,"points":[[726.81,480.7],[736.31,490.2],[726.81,499.7],[717.31,490.2]],"labelX":726.81,"labelY":490.2},{"id":"c3dccc53-8fb2-40cf-bb67-a0ae317fd03e","sourceNumber":2,"active":true,"points":[[754.58,482.5],[764.08,492.0],[754.58,501.5],[745.08,492.0]],"labelX":754.58,"labelY":492.0},{"id":"9aa8e4ea-246b-47e1-8f97-8b3ea5c1d9da","sourceNumber":6,"active":true,"points":[[699.07,479.22],[708.57,488.72],[699.07,498.22],[689.57,488.72]],"labelX":699.07,"labelY":488.72},{"id":"66b276ac-2c61-4a13-b025-4e2a525db87a","sourceNumber":8,"active":true,"points":[[671.04,472.5],[680.54,482.0],[671.04,491.5],[661.54,482.0]],"labelX":671.04,"labelY":482.0},{"id":"14805afc-c076-42bd-b64d-79f1598bfdd5","sourceNumber":10,"active":true,"points":[[635.93,479.46],[645.43,488.96],[635.93,498.46],[626.43,488.96]],"labelX":635.93,"labelY":488.96},{"id":"1dc93a92-8876-4e23-a0d3-569cc2f9c72a","sourceNumber":12,"active":true,"points":[[608.22,482.55],[617.72,492.05],[608.22,501.55],[598.72,492.05]],"labelX":608.22,"labelY":492.05},{"id":"63a2ff85-eda2-4cf3-974d-35295e0ecde0","sourceNumber":14,"active":true,"points":[[580.73,485.86],[590.23,495.36],[580.73,504.86],[571.23,495.36]],"labelX":580.73,"labelY":495.36},{"id":"25860e40-7e92-4b8f-a27d-1cbbaa8890ea","sourceNumber":16,"active":true,"points":[[552.73,481.74],[562.23,491.24],[552.73,500.74],[543.23,491.24]],"labelX":552.73,"labelY":491.24},{"id":"97fa577f-937f-4943-a821-f4159c82508b","sourceNumber":22,"active":true,"points":[[460.07,435.16],[469.57,444.66],[460.07,454.16],[450.57,444.66]],"labelX":460.07,"labelY":444.66},{"id":"ed5aef54-7e68-4b2c-9e3b-b6421c5dd5a1","sourceNumber":20,"active":true,"points":[[487.85,435.21],[497.35,444.71],[487.85,454.21],[478.35,444.71]],"labelX":487.85,"labelY":444.71},{"id":"35f52117-f968-4dff-a48e-1d6a17208149","sourceNumber":18,"active":true,"points":[[515.91,433.02],[525.41,442.52],[515.91,452.02],[506.41,442.52]],"labelX":515.91,"labelY":442.52},{"id":"20dd7c82-535d-437c-8039-99091324987b","sourceNumber":24,"active":true,"points":[[432.45,429.46],[441.95,438.96],[432.45,448.46],[422.95,438.96]],"labelX":432.45,"labelY":438.96},{"id":"5d456f0d-1d87-44f4-ba1f-307c4510cff4","sourceNumber":26,"active":true,"points":[[396.01,435.21],[405.51,444.71],[396.01,454.21],[386.51,444.71]],"labelX":396.01,"labelY":444.71},{"id":"2dcba6a3-f6c4-4b31-8e18-04040c7ab612","sourceNumber":32,"active":true,"points":[[313.11,429.12],[322.61,438.62],[313.11,448.12],[303.61,438.62]],"labelX":313.11,"labelY":438.62},{"id":"f979c885-b772-4a80-af48-ef93b61e3eb8","sourceNumber":28,"active":true,"points":[[368.44,435.21],[377.94,444.71],[368.44,454.21],[358.94,444.71]],"labelX":368.44,"labelY":444.71},{"id":"80ff889d-0222-4051-8f84-9a874c24203c","sourceNumber":34,"active":true,"points":[[245.97,400.56],[255.47,410.06],[245.97,419.56],[236.47,410.06]],"labelX":245.97,"labelY":410.06},{"id":"961b3ad2-1700-45fa-8b9f-9f160b36f64b","sourceNumber":38,"active":true,"points":[[256.76,455.88],[266.26,465.38],[256.76,474.88],[247.26,465.38]],"labelX":256.76,"labelY":465.38},{"id":"c7a6bf8a-3e3c-4b7f-854c-fd752a08f3db","sourceNumber":41,"active":true,"points":[[262.93,511.3],[272.43,520.8],[262.93,530.3],[253.43,520.8]],"labelX":262.93,"labelY":520.8},{"id":"e18a66b9-1b4f-4336-8e8f-e47f0bb9adb8","sourceNumber":36,"active":true,"points":[[259.84,483.77],[269.34,493.27],[259.84,502.77],[250.34,493.27]],"labelX":259.84,"labelY":493.27},{"id":"b982576e-1346-442f-9261-b6be315bc562","sourceNumber":40,"active":true,"points":[[253.8,428.36],[263.3,437.86],[253.8,447.36],[244.3,437.86]],"labelX":253.8,"labelY":437.86},{"id":"dd5ffe76-fcdd-4bc5-aeb6-4f49f3381e24","sourceNumber":30,"active":true,"points":[[340.78,435.24],[350.28,444.74],[340.78,454.24],[331.28,444.74]],"labelX":340.78,"labelY":444.74}],"sourceUrl":"https://drive.google.com/file/d/1gj4kHdZUi3cbUEQGFWDV-90JUInHIvm1/view","geometryPolicy":"Показаны все 41 вилла. Всего в проекте 74 юнита: 41 вилла и 33 апартамента. Подписи вилл сопоставлены по нумерованному плану; ромбы обозначают точки подписей, а не границы участков."},{"id":"apartments","label":"Апартаменты · 33","units":[],"sourceUrl":"https://drive.google.com/file/d/1-eAcSXYPe-rWGLka79EyDzaMPnZLx5i0/view","unmappedMessage":"В проекте 33 апартамента. Для них доступна отдельная поэтажная схема по ссылке «Открыть мастер-план». Их геометрия и соответствие всех продажных номеров пока не подтверждены; схема 41 виллы к апартаментам не относится."}]},"b6f0b021-e5b0-40c3-9b90-7b21c6b915d6":{"viewBox":[0,0,1050,270],"labelFontSize":18,"unitStrokeWidth":2,"sourceUrl":"https://drive.google.com/file/d/1wiYvrTLTQghxB6PeFoIv9E-Ujtw5M0_C/view","geometryPolicy":"Показан блок U Villas 2: семь вилл, №1–7. Всего в проекте 13 вилл: 6 в первом блоке и 7 во втором.","unitCountWord":["юнит","юнита","юнитов"],"defaultGroup":"overview","groups":[{"id":"overview","label":"Общий мастер-план","units":[],"overviewPanels":["uv1","uv2"],"overviewNotice":"Две самостоятельные очереди: 6 и 7 вилл, всего 13. Их взаимное расположение не подтверждено единым генпланом; панели ниже не изображают соседство участков.","summaryLabel":"Общий обзор проекта","sourceUrl":"https://drive.google.com/file/d/1wiYvrTLTQghxB6PeFoIv9E-Ujtw5M0_C/view"},{"id":"uv1","label":"U Villas 1 · 6 вилл","units":[],"sourceUrl":"https://drive.google.com/file/d/1x-vj2is4LxPgv1u_iCQLaEiUZhBCKjyC/view","unmappedMessage":"В U Villas 1 шесть вилл, №1–6. Их карточки есть в «Шахматке и списке». Расположение продажных номеров на мастер-плане первого блока пока не подтверждено."},{"id":"uv2","label":"U Villas 2 · 7 вилл","units":[{"id":"9cd6e8bd-6988-45d5-8ed3-981b46766c2f","sourceNumber":1,"active":true,"points":[[22,44],[134,44],[134,170],[22,170]],"labelX":78.0,"labelY":107.0},{"id":"0e8b457e-cbfe-496f-a546-310fd7e992a4","sourceNumber":2,"active":true,"points":[[156,44],[268,44],[268,170],[156,170]],"labelX":212.0,"labelY":107.0},{"id":"61c42b37-772e-4e99-87e7-fe9d46d0acbc","sourceNumber":3,"active":true,"points":[[290,44],[402,44],[402,170],[290,170]],"labelX":346.0,"labelY":107.0},{"id":"4bf1f496-f60a-4ce8-808d-32bf966a56ac","sourceNumber":4,"active":true,"points":[[424,44],[536,44],[536,170],[424,170]],"labelX":480.0,"labelY":107.0},{"id":"5ca021ff-7f68-44cb-bf04-0abc8ddf3137","sourceNumber":5,"active":true,"points":[[558,44],[670,44],[670,170],[558,170]],"labelX":614.0,"labelY":107.0},{"id":"833916c5-2717-4068-b4b0-303958496f23","sourceNumber":6,"active":true,"points":[[692,44],[804,44],[804,170],[692,170]],"labelX":748.0,"labelY":107.0},{"id":"f30ec0f7-ee25-4b32-90d4-4d025a65a378","sourceNumber":7,"active":true,"points":[[826,44],[938,44],[938,170],[826,170]],"labelX":882.0,"labelY":107.0}]}]},"29cd54fb-eaeb-4cf2-9320-2e685395e313":{"viewBox":[0,0,1280,410],"groups":[{"id":"overview","label":"Общий мастер-план","units":[],"overviewPanels":["floor-1","floor-2","floor-3"],"overviewNotice":"Общий обзор всех этажей и вилл проекта. Каждый этаж подписан отдельно; квартиры разных этажей не являются отдельными участками земли. Нажмите на нужный этаж для подробного плана.","summaryLabel":"Общий обзор проекта","sourceUrl":"https://drive.google.com/file/d/1tM854TQVyG7odzn5qYqBFE4d7lnX-Ee_/view"},{"id":"floor-1","label":"Этаж 1","units":[{"id":"9f3db700-8b11-4eea-882f-d9863687d073","sourceNumber":101,"active":true,"points":[[36,55],[118,55],[118,155],[36,155]],"labelX":77.0,"labelY":105.0},{"id":"2bcca680-3295-4589-9833-09da245da885","sourceNumber":102,"active":true,"points":[[143,55],[225,55],[225,155],[143,155]],"labelX":184.0,"labelY":105.0},{"id":"0180c374-7e8c-4ad2-8834-137589ce6aeb","sourceNumber":103,"active":true,"points":[[357,55],[439,55],[439,155],[357,155]],"labelX":398.0,"labelY":105.0},{"id":"6ded90cf-2d1d-4c66-89a0-6f980d68081e","sourceNumber":104,"active":true,"points":[[464,55],[546,55],[546,155],[464,155]],"labelX":505.0,"labelY":105.0},{"id":"43c80438-c6c6-4110-ad9b-f660c4dbe69e","sourceNumber":105,"active":true,"points":[[571,55],[653,55],[653,155],[571,155]],"labelX":612.0,"labelY":105.0},{"id":"a07535f6-9a43-47ab-a173-672c700ce73b","sourceNumber":106,"active":true,"points":[[785,55],[867,55],[867,155],[785,155]],"labelX":826.0,"labelY":105.0},{"id":"b49942c1-6285-4c67-8ed0-8b8e2c94eed9","sourceNumber":107,"active":true,"points":[[892,55],[974,55],[974,155],[892,155]],"labelX":933.0,"labelY":105.0},{"id":"df9ea22e-61a6-4f85-9e7b-41389946c2f5","sourceNumber":108,"active":true,"points":[[999,55],[1081,55],[1081,155],[999,155]],"labelX":1040.0,"labelY":105.0},{"id":"07dae8a6-25f7-4bc3-a7d4-8baabc9526ec","sourceNumber":109,"active":true,"points":[[1106,55],[1188,55],[1188,155],[1106,155]],"labelX":1147.0,"labelY":105.0}],"sourcePage":1},{"id":"floor-2","label":"Этаж 2","units":[{"id":"87a2319a-cb49-47fc-9b91-bcc8b4e8f991","sourceNumber":1,"active":true,"points":[[36,55],[118,55],[118,155],[36,155]],"labelX":77.0,"labelY":105.0},{"id":"fd544525-cd90-44a8-b42e-8d208553e8a1","sourceNumber":3,"active":true,"points":[[143,55],[225,55],[225,155],[143,155]],"labelX":184.0,"labelY":105.0},{"id":"e8987a63-7126-447e-96e6-23433aa9fe6f","sourceNumber":5,"active":true,"points":[[357,55],[439,55],[439,155],[357,155]],"labelX":398.0,"labelY":105.0},{"id":"6b74a875-8d72-491e-be41-31e1c825028a","sourceNumber":7,"active":true,"points":[[571,55],[653,55],[653,155],[571,155]],"labelX":612.0,"labelY":105.0},{"id":"f751c05b-598e-4489-afc8-7bfa0dd3adaa","sourceNumber":2,"active":true,"points":[[36,193],[118,193],[118,293],[36,293]],"labelX":77.0,"labelY":243.0},{"id":"e5bc38f8-368e-4a7d-bdf1-f0bfb70d43e3","sourceNumber":4,"active":true,"points":[[143,193],[225,193],[225,293],[143,293]],"labelX":184.0,"labelY":243.0},{"id":"0e8e978a-c584-4023-b588-6c0112f9a2ef","sourceNumber":6,"active":true,"points":[[357,193],[439,193],[439,293],[357,293]],"labelX":398.0,"labelY":243.0},{"id":"5b4498d6-06a3-4315-b522-176ece96535b","sourceNumber":8,"active":true,"points":[[464,193],[546,193],[546,293],[464,293]],"labelX":505.0,"labelY":243.0},{"id":"e3571c7d-6dea-4715-a94d-e0a4efc597b4","sourceNumber":9,"active":true,"points":[[571,193],[653,193],[653,293],[571,293]],"labelX":612.0,"labelY":243.0},{"id":"3038f53f-8429-403c-bfc1-48d2a780885b","sourceNumber":10,"active":true,"points":[[785,193],[867,193],[867,293],[785,293]],"labelX":826.0,"labelY":243.0},{"id":"3854538b-28d4-40a9-8589-7697671b2ec3","sourceNumber":11,"active":true,"points":[[892,193],[974,193],[974,293],[892,293]],"labelX":933.0,"labelY":243.0},{"id":"b466c632-dc92-4a73-ae7e-cc075a1dcfcb","sourceNumber":12,"active":true,"points":[[999,193],[1081,193],[1081,293],[999,293]],"labelX":1040.0,"labelY":243.0},{"id":"72b28a65-49ea-42ba-bab6-f0a73a95ce00","sourceNumber":13,"active":true,"points":[[1106,193],[1188,193],[1188,293],[1106,293]],"labelX":1147.0,"labelY":243.0}],"sourcePage":1},{"id":"floor-3","label":"Этаж 3","units":[{"id":"3e5636cd-c06b-41f4-aea8-c31b54976ee7","sourceNumber":15,"active":true,"points":[[143,55],[225,55],[225,155],[143,155]],"labelX":184.0,"labelY":105.0},{"id":"0085baf5-92c2-420e-8e57-f45770a1b68f","sourceNumber":18,"active":true,"points":[[464,55],[546,55],[546,155],[464,155]],"labelX":505.0,"labelY":105.0},{"id":"7f36a4e1-1501-4f04-9048-11b9f87dc262","sourceNumber":19,"active":true,"points":[[571,55],[653,55],[653,155],[571,155]],"labelX":612.0,"labelY":105.0},{"id":"218868b2-8c4a-46ad-981b-3438e0cb0b6d","sourceNumber":23,"active":true,"points":[[892,55],[974,55],[974,155],[892,155]],"labelX":933.0,"labelY":105.0},{"id":"ab510913-ae43-4a03-b348-2e16336e52ff","sourceNumber":14,"active":true,"points":[[36,193],[118,193],[118,293],[36,293]],"labelX":77.0,"labelY":243.0},{"id":"376cef00-154f-4cd0-961e-8c0b3638f122","sourceNumber":16,"active":true,"points":[[143,193],[225,193],[225,293],[143,293]],"labelX":184.0,"labelY":243.0},{"id":"b5d32879-4e12-4a5c-8395-79a408ba0039","sourceNumber":17,"active":true,"points":[[357,193],[439,193],[439,293],[357,293]],"labelX":398.0,"labelY":243.0},{"id":"4720f8e5-fbb3-433a-b3b2-070a3b61bb07","sourceNumber":20,"active":true,"points":[[785,193],[867,193],[867,293],[785,293]],"labelX":826.0,"labelY":243.0},{"id":"5de43946-c478-4e97-8013-1f9893602510","sourceNumber":21,"active":true,"points":[[892,193],[974,193],[974,293],[892,293]],"labelX":933.0,"labelY":243.0},{"id":"2149ebcb-888e-4c1d-b60a-f5992672414b","sourceNumber":22,"active":true,"points":[[999,193],[1081,193],[1081,293],[999,293]],"labelX":1040.0,"labelY":243.0}],"sourcePage":2}],"labelFontSize":15,"unitStrokeWidth":2,"sourceUrl":"https://drive.google.com/file/d/1tM854TQVyG7odzn5qYqBFE4d7lnX-Ee_/view","geometryPolicy":"Схематичная раскладка по проверенным планам этажей. Пропуски между крыльями сохранены; контуры не являются границами помещений.","unitCountWord":["юнит","юнита","юнитов"],"defaultGroup":"overview"},"c65f9e7b-ee24-4126-ac97-65abd2162ac2":{"viewBox":[0,0,720,760],"groups":[{"id":"overview","label":"Общий мастер-план","units":[],"overviewPanels":["floor-1","floor-2","floor-3","floor-4"],"overviewNotice":"Общий обзор всех этажей и вилл проекта. Каждый этаж подписан отдельно; квартиры разных этажей не являются отдельными участками земли. Нажмите на нужный этаж для подробного плана.","summaryLabel":"Общий обзор проекта","sourceUrl":"https://drive.google.com/file/d/1UnUCmWp4njsGPJmwA9ULzwMVd6DIQDkU/view"},{"id":"floor-1","label":"Этаж 1 + виллы","units":[{"id":"fa0edba0-2130-402f-a35e-d659feb68af1","sourceNumber":101,"active":true,"points":[[65,42],[225,42],[225,120],[65,120]],"labelX":145.0,"labelY":81.0},{"id":"89c10abc-b447-405e-b62e-cf4808c77c4e","sourceNumber":102,"active":true,"points":[[785,42],[945,42],[945,120],[785,120]],"labelX":865.0,"labelY":81.0},{"id":"80f6b634-7e78-4795-b2ee-cf3c07419d85","sourceNumber":103,"active":true,"points":[[65,148],[225,148],[225,226],[65,226]],"labelX":145.0,"labelY":187.0},{"id":"6a132392-4c7b-4f8a-ac5c-2a960ca841f9","sourceNumber":104,"active":true,"points":[[785,148],[945,148],[945,226],[785,226]],"labelX":865.0,"labelY":187.0},{"id":"e905a27b-6828-4673-8443-8ccde24521e2","sourceNumber":105,"active":true,"points":[[65,254],[225,254],[225,332],[65,332]],"labelX":145.0,"labelY":293.0},{"id":"e77e56e3-072c-4ebf-a639-aa454b5262e4","sourceNumber":106,"active":true,"points":[[785,254],[945,254],[945,332],[785,332]],"labelX":865.0,"labelY":293.0},{"id":"01ff4e77-e623-4821-b7e6-b4ad28cb87f5","sourceNumber":107,"active":true,"points":[[65,360],[225,360],[225,438],[65,438]],"labelX":145.0,"labelY":399.0},{"id":"1ec36c56-a67a-4901-b84d-d190e20a54ad","sourceNumber":108,"active":true,"points":[[785,360],[945,360],[945,438],[785,438]],"labelX":865.0,"labelY":399.0},{"id":"ced97f85-0dac-4961-8788-facad16c98ec","sourceNumber":109,"active":true,"points":[[65,466],[225,466],[225,544],[65,544]],"labelX":145.0,"labelY":505.0},{"id":"728dcff6-a358-499e-a1f3-a32f581ae1fa","sourceNumber":110,"active":true,"points":[[785,466],[945,466],[945,544],[785,544]],"labelX":865.0,"labelY":505.0},{"id":"2d1965e6-220a-4aab-9ed5-45d6254219db","sourceNumber":1,"active":true,"points":[[65,572],[225,572],[225,650],[65,650]],"labelX":145.0,"labelY":611.0},{"id":"928cc36d-adb3-4210-9f27-fff78989e83c","sourceNumber":2,"active":true,"points":[[225,572],[385,572],[385,650],[225,650]],"labelX":305.0,"labelY":611.0},{"id":"8ba3ef61-ffa0-4744-afb3-82753639dd0d","sourceNumber":3,"active":true,"points":[[385,572],[545,572],[545,650],[385,650]],"labelX":465.0,"labelY":611.0}],"sourcePage":2},{"id":"floor-2","label":"Этаж 2","units":[{"id":"fa230e41-e3d2-4460-86f2-91a9ebfdf1f3","sourceNumber":201,"active":true,"points":[[65,42],[225,42],[225,120],[65,120]],"labelX":145.0,"labelY":81.0},{"id":"b3e5e075-9b08-49dc-a6e0-7d5e3e202bbe","sourceNumber":202,"active":true,"points":[[785,42],[945,42],[945,120],[785,120]],"labelX":865.0,"labelY":81.0},{"id":"f5ed475e-50d7-453c-869e-cc7b2be16f17","sourceNumber":203,"active":true,"points":[[65,148],[225,148],[225,226],[65,226]],"labelX":145.0,"labelY":187.0},{"id":"f5d758d0-5424-41ad-a0f6-16df9f8ce668","sourceNumber":204,"active":true,"points":[[785,148],[945,148],[945,226],[785,226]],"labelX":865.0,"labelY":187.0},{"id":"2c3f73b8-51a6-4f0e-a9f4-8649119fc0b9","sourceNumber":205,"active":true,"points":[[65,254],[225,254],[225,332],[65,332]],"labelX":145.0,"labelY":293.0},{"id":"5f7645d4-9ec6-44a1-b129-8b982a260e2d","sourceNumber":206,"active":true,"points":[[785,254],[945,254],[945,332],[785,332]],"labelX":865.0,"labelY":293.0},{"id":"58806e80-42c5-4a37-892a-94dcec944333","sourceNumber":207,"active":true,"points":[[65,360],[225,360],[225,438],[65,438]],"labelX":145.0,"labelY":399.0},{"id":"9f9611fc-0766-4ef2-a7e7-3c51113f7a8e","sourceNumber":208,"active":true,"points":[[785,360],[945,360],[945,438],[785,438]],"labelX":865.0,"labelY":399.0},{"id":"d32227a2-6a54-4212-aa6e-965ecc96d058","sourceNumber":209,"active":true,"points":[[65,466],[225,466],[225,544],[65,544]],"labelX":145.0,"labelY":505.0},{"id":"a56ecfe1-2259-4762-bf1c-492fa7ef5e1e","sourceNumber":210,"active":true,"points":[[785,466],[945,466],[945,544],[785,544]],"labelX":865.0,"labelY":505.0}],"sourcePage":3},{"id":"floor-3","label":"Этаж 3","units":[{"id":"7d58d195-ec72-4547-bd15-9442ff4d89bd","sourceNumber":301,"active":true,"points":[[65,42],[225,42],[225,120],[65,120]],"labelX":145.0,"labelY":81.0},{"id":"fd0ff5ab-b793-4542-9240-0f422981f0b1","sourceNumber":302,"active":true,"points":[[785,42],[945,42],[945,120],[785,120]],"labelX":865.0,"labelY":81.0},{"id":"1c382dcd-9f2b-46a3-8709-132c4aa4d881","sourceNumber":303,"active":true,"points":[[65,148],[225,148],[225,226],[65,226]],"labelX":145.0,"labelY":187.0},{"id":"a47d4552-02ed-483d-b84e-5238de0ad601","sourceNumber":304,"active":true,"points":[[785,148],[945,148],[945,226],[785,226]],"labelX":865.0,"labelY":187.0},{"id":"818fb48c-9ebd-4cc3-bd1b-8cc82df34c51","sourceNumber":305,"active":true,"points":[[65,254],[225,254],[225,332],[65,332]],"labelX":145.0,"labelY":293.0},{"id":"5504b61f-7ad0-445c-808e-8dc8aeb7ff5c","sourceNumber":306,"active":true,"points":[[785,254],[945,254],[945,332],[785,332]],"labelX":865.0,"labelY":293.0},{"id":"e90b94d0-f58e-4305-8dea-8fb5e1a01e8d","sourceNumber":307,"active":true,"points":[[65,360],[225,360],[225,438],[65,438]],"labelX":145.0,"labelY":399.0},{"id":"3e89186e-cff9-4c3b-903c-35485bcd1831","sourceNumber":308,"active":true,"points":[[785,360],[945,360],[945,438],[785,438]],"labelX":865.0,"labelY":399.0},{"id":"6ad9ed68-ec3f-45f6-a2ab-4dfa89d05fc4","sourceNumber":309,"active":true,"points":[[65,466],[225,466],[225,544],[65,544]],"labelX":145.0,"labelY":505.0},{"id":"2cf727b1-d0eb-4ec1-9d94-fcc5e2396e30","sourceNumber":310,"active":true,"points":[[625,466],[785,466],[785,544],[625,544]],"labelX":705.0,"labelY":505.0},{"id":"f127fc2a-aeae-477f-8a76-d5c2f557ae3e","sourceNumber":311,"active":true,"points":[[785,466],[945,466],[945,544],[785,544]],"labelX":865.0,"labelY":505.0}],"sourcePage":4},{"id":"floor-4","label":"Этаж 4","units":[{"id":"e798b898-611d-4c5e-8af7-26d3b256c7bb","sourceNumber":401,"active":true,"points":[[65,42],[225,42],[225,120],[65,120]],"labelX":145.0,"labelY":81.0},{"id":"4b2710be-829b-4b8f-ba80-fd12e43837cf","sourceNumber":402,"active":true,"points":[[785,42],[945,42],[945,120],[785,120]],"labelX":865.0,"labelY":81.0},{"id":"27e2a64f-4578-4c7e-99ce-b54ef48e18a1","sourceNumber":403,"active":true,"points":[[65,148],[225,148],[225,226],[65,226]],"labelX":145.0,"labelY":187.0},{"id":"9e84de2e-269a-488f-a7b8-dc6f98e89bbd","sourceNumber":404,"active":true,"points":[[785,148],[945,148],[945,226],[785,226]],"labelX":865.0,"labelY":187.0},{"id":"068599d6-1ec4-4106-8ddc-58e311c3922a","sourceNumber":405,"active":true,"points":[[65,254],[225,254],[225,332],[65,332]],"labelX":145.0,"labelY":293.0},{"id":"35cc5eec-5496-4a5b-96cb-1da103be31c9","sourceNumber":406,"active":true,"points":[[785,254],[945,254],[945,332],[785,332]],"labelX":865.0,"labelY":293.0},{"id":"2dc22485-6f0d-4fe3-bbc4-89eae7fbfa2d","sourceNumber":407,"active":true,"points":[[65,360],[225,360],[225,438],[65,438]],"labelX":145.0,"labelY":399.0},{"id":"92c71bf6-4a2b-4cc0-a53a-52010a2c0c2a","sourceNumber":408,"active":true,"points":[[785,360],[945,360],[945,438],[785,438]],"labelX":865.0,"labelY":399.0},{"id":"4bc03b94-b919-496d-9493-a15fd610af97","sourceNumber":409,"active":true,"points":[[65,466],[225,466],[225,544],[65,544]],"labelX":145.0,"labelY":505.0},{"id":"bd31ba07-d1f1-4f63-ad30-4fb239d22f00","sourceNumber":410,"active":true,"points":[[625,466],[785,466],[785,544],[625,544]],"labelX":705.0,"labelY":505.0},{"id":"b678e882-0afd-4f64-b12f-8382f98fd983","sourceNumber":411,"active":true,"points":[[785,466],[945,466],[945,544],[785,544]],"labelX":865.0,"labelY":505.0}],"sourcePage":5}],"context":[{"points":[[280,36],[440,36],[440,632],[280,632]],"fill":"#e1e5e8","stroke":"#c4cbd0","strokeWidth":1.5,"kind":"road"}],"labelFontSize":16,"unitStrokeWidth":2,"sourceUrl":"https://drive.google.com/file/d/1UnUCmWp4njsGPJmwA9ULzwMVd6DIQDkU/view","geometryPolicy":"Схематичная раскладка по пронумерованным планам этажей. Центральная полоса — коридор; контуры юнитов не являются границами помещений.","unitCountWord":["юнит","юнита","юнитов"],"defaultGroup":"overview"},"4d5d7b8e-986c-43c3-915f-f796ae7844a9":{"viewBox":[0,0,920,660],"units":[{"id":"8c84e31a-8cc2-5f0d-8250-a4033b7bf635","sourceNumber":1,"active":true,"points":[[30,30],[450,30],[450,125],[30,125]],"labelX":240,"labelY":77.5},{"id":"19991bd1-d0b6-534b-8265-44f2d154ceac","sourceNumber":2,"active":true,"points":[[470,30],[890,30],[890,125],[470,125]],"labelX":680,"labelY":77.5},{"id":"4e142b9a-c670-593d-ac3b-8eb7a6023e03","sourceNumber":3,"active":true,"points":[[30,130],[450,130],[450,225],[30,225]],"labelX":240,"labelY":177.5},{"id":"2710f852-5f58-5829-b947-73108b967170","sourceNumber":4,"active":true,"points":[[470,130],[890,130],[890,225],[470,225]],"labelX":680,"labelY":177.5},{"id":"b42180a4-3d38-55fb-985c-c3c07b9b7627","sourceNumber":5,"active":true,"points":[[30,230],[450,230],[450,325],[30,325]],"labelX":240,"labelY":277.5},{"id":"7b7c0a09-1894-5b48-bb11-8e04e2447b0c","sourceNumber":6,"active":true,"points":[[470,230],[890,230],[890,325],[470,325]],"labelX":680,"labelY":277.5},{"id":"a796c985-51c5-5a72-9317-8084cd7459b6","sourceNumber":7,"active":true,"points":[[30,330],[450,330],[450,425],[30,425]],"labelX":240,"labelY":377.5},{"id":"19b91fd1-0d17-5940-86e6-18c656581ad7","sourceNumber":8,"active":true,"points":[[470,330],[890,330],[890,425],[470,425]],"labelX":680,"labelY":377.5},{"id":"1db26780-4350-5388-99ad-978258bdbf66","sourceNumber":9,"active":true,"points":[[30,430],[450,430],[450,525],[30,525]],"labelX":240,"labelY":477.5},{"id":"8e7c2a3d-63b0-5c46-bc3d-4bc90f1a2056","sourceNumber":10,"active":true,"points":[[470,430],[890,430],[890,525],[470,525]],"labelX":680,"labelY":477.5},{"id":"efb2d9fb-3d92-5ea5-a3a1-1d4104c2258e","sourceNumber":11,"active":true,"points":[[30,530],[450,530],[450,625],[30,625]],"labelX":240,"labelY":577.5},{"id":"68e9b582-ef4a-53f6-962c-093790b812df","sourceNumber":12,"active":true,"points":[[470,530],[890,530],[890,625],[470,625]],"labelX":680,"labelY":577.5}],"context":[],"unitCountWord":["вилла","виллы","вилл"],"labelFontSize":18,"unitStrokeWidth":1.5,"geometryPolicy":"Все 12 вилл показаны по нумерованному мастер-плану комплекса из презентации «Costal Village RU без лого.pdf», стр.6 (получена 02.11.2026). Пары сверху вниз: 1/2, 3/4, 5/6, 7/8, 9/10, 11/12; нечётные слева. Схема сохраняет взаимное расположение и номера, прямоугольники не являются юридическими границами участков. Ссылка на презентацию пока не добавлена по решению пользователя.","groups":[{"id":"overview","label":"Общий мастер-план","units":[{"id":"8c84e31a-8cc2-5f0d-8250-a4033b7bf635","sourceNumber":1,"active":true,"points":[[30,30],[450,30],[450,125],[30,125]],"labelX":240,"labelY":77.5},{"id":"19991bd1-d0b6-534b-8265-44f2d154ceac","sourceNumber":2,"active":true,"points":[[470,30],[890,30],[890,125],[470,125]],"labelX":680,"labelY":77.5},{"id":"4e142b9a-c670-593d-ac3b-8eb7a6023e03","sourceNumber":3,"active":true,"points":[[30,130],[450,130],[450,225],[30,225]],"labelX":240,"labelY":177.5},{"id":"2710f852-5f58-5829-b947-73108b967170","sourceNumber":4,"active":true,"points":[[470,130],[890,130],[890,225],[470,225]],"labelX":680,"labelY":177.5},{"id":"b42180a4-3d38-55fb-985c-c3c07b9b7627","sourceNumber":5,"active":true,"points":[[30,230],[450,230],[450,325],[30,325]],"labelX":240,"labelY":277.5},{"id":"7b7c0a09-1894-5b48-bb11-8e04e2447b0c","sourceNumber":6,"active":true,"points":[[470,230],[890,230],[890,325],[470,325]],"labelX":680,"labelY":277.5},{"id":"a796c985-51c5-5a72-9317-8084cd7459b6","sourceNumber":7,"active":true,"points":[[30,330],[450,330],[450,425],[30,425]],"labelX":240,"labelY":377.5},{"id":"19b91fd1-0d17-5940-86e6-18c656581ad7","sourceNumber":8,"active":true,"points":[[470,330],[890,330],[890,425],[470,425]],"labelX":680,"labelY":377.5},{"id":"1db26780-4350-5388-99ad-978258bdbf66","sourceNumber":9,"active":true,"points":[[30,430],[450,430],[450,525],[30,525]],"labelX":240,"labelY":477.5},{"id":"8e7c2a3d-63b0-5c46-bc3d-4bc90f1a2056","sourceNumber":10,"active":true,"points":[[470,430],[890,430],[890,525],[470,525]],"labelX":680,"labelY":477.5},{"id":"efb2d9fb-3d92-5ea5-a3a1-1d4104c2258e","sourceNumber":11,"active":true,"points":[[30,530],[450,530],[450,625],[30,625]],"labelX":240,"labelY":577.5},{"id":"68e9b582-ef4a-53f6-962c-093790b812df","sourceNumber":12,"active":true,"points":[[470,530],[890,530],[890,625],[470,625]],"labelX":680,"labelY":577.5}],"sourceUrl":"","geometryPolicy":"Все 12 вилл показаны по нумерованному мастер-плану комплекса из презентации «Costal Village RU без лого.pdf», стр.6 (получена 02.11.2026). Пары сверху вниз: 1/2, 3/4, 5/6, 7/8, 9/10, 11/12; нечётные слева. Схема сохраняет взаимное расположение и номера, прямоугольники не являются юридическими границами участков. Ссылка на презентацию пока не добавлена по решению пользователя."}],"defaultGroup":"overview"}};
/* xo-hotel-floor33-module-init-20261104 */
projectSiteplanGeometry["ebdb6b9e-218b-4da6-9479-eb009051a456"]={"viewBox":[-45,-45,1810,2700],"units":[],"groups":[{"id":"overview","label":"Общий мастер-план","isOverview":true,"unmappedMessage":"Поэтажный план апарт-отеля подтверждён. Обновлённый общий генплан территории с виллами пока не предоставлен. Выберите этаж апарт-отеля; расположение вилл не изменено.","units":[],"viewBox":[0,0,1720,2610]},{"id":"hotel-floor-1","label":"Апарт-отель · этаж 1","viewBox":[-45,-45,1810,2700],"sourcePage":2,"summaryLabel":"Этаж 1 · 11 апартаментов · 101–111","units":[{"id":"490afdb1-cfa4-4696-968b-f521cbc1e93e","sourceNumber":101,"active":true,"points":[[0,0],[660,0],[660,280],[780,280],[780,600],[0,600]],"labelX":350,"labelY":300,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"4ae2de63-9b6a-4769-9bf7-f60cdcbe761b","sourceNumber":102,"active":true,"points":[[1060,0],[1720,0],[1720,600],[940,600],[940,280],[1060,280]],"labelX":1370,"labelY":300,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"99bdab26-d095-4b01-973c-76d164a3470a","sourceNumber":103,"active":true,"points":[[0,600],[780,600],[780,1055],[0,1055]],"labelX":350,"labelY":827.5,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"d13482ec-eae0-436f-ba35-6c9d1df1d54f","sourceNumber":104,"active":true,"points":[[940,600],[1720,600],[1720,1055],[940,1055]],"labelX":1370,"labelY":827.5,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"825bdc43-bf06-4c53-9aff-5f981ae30955","sourceNumber":105,"active":true,"points":[[0,1055],[780,1055],[780,1510],[0,1510]],"labelX":350,"labelY":1282.5,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"5f2cac4d-7189-4527-9ed9-466f7adf5bf1","sourceNumber":106,"active":true,"points":[[940,1055],[1720,1055],[1720,1510],[940,1510]],"labelX":1370,"labelY":1282.5,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"a60028ed-20e6-4b79-8189-d83f06de9bcf","sourceNumber":107,"active":true,"points":[[0,1510],[780,1510],[780,1965],[0,1965]],"labelX":350,"labelY":1737.5,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"c482ab40-6253-4c31-9d35-5329a73c60f0","sourceNumber":108,"active":true,"points":[[940,1510],[1720,1510],[1720,1965],[940,1965]],"labelX":1370,"labelY":1737.5,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"f7caa3c3-34a3-4f79-89c4-0a3375590518","sourceNumber":109,"active":true,"points":[[0,1965],[555,1965],[555,2610],[0,2610]],"labelX":277.5,"labelY":2350,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"0c2a69c7-b5f0-450d-bdce-f26b46140a0a","sourceNumber":110,"active":true,"points":[[555,2110],[1165,2110],[1165,2610],[555,2610]],"labelX":860,"labelY":2400,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"376d4e70-7824-4d9b-a0a5-0cbef8c31571","sourceNumber":111,"active":true,"points":[[1165,1965],[1720,1965],[1720,2610],[1165,2610]],"labelX":1442.5,"labelY":2350,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"}],"context":[{"kind":"corridor","points":[[780,280],[940,280],[940,1965],[1165,1965],[1165,2110],[555,2110],[555,1965],[780,1965]],"fill":"#e1e5e8","stroke":"#8995a5"},{"kind":"stairs","points":[[660,0],[1060,0],[1060,280],[660,280]],"fill":"#dbe2ec","stroke":"#8995a5"}],"buildings":[{"label":"Лестница","points":[[660,0],[1060,0],[1060,280],[660,280]],"labelX":860,"labelY":145}],"geometryPolicy":"Нумерация и расположение апартаментов сверены с предоставленным поэтажным планом: четыре пары по сторонам коридора, затем три апартамента в нижнем ряду. Цветные контуры схематичны; точные размеры и границы помещений смотрите в исходном чертеже."},{"id":"hotel-floor-2","label":"Апарт-отель · этаж 2","viewBox":[-45,-45,1810,2700],"sourcePage":3,"summaryLabel":"Этаж 2 · 11 апартаментов · 201–211","units":[{"id":"1959dbd0-08ac-43a1-9f9e-bbda0bd1413b","sourceNumber":201,"active":true,"points":[[0,0],[660,0],[660,280],[780,280],[780,600],[0,600]],"labelX":350,"labelY":300,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"0861e844-5742-49a9-bea7-e7d531c3d8c6","sourceNumber":202,"active":true,"points":[[1060,0],[1720,0],[1720,600],[940,600],[940,280],[1060,280]],"labelX":1370,"labelY":300,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"42258a4c-e815-4b38-a1c1-5fa52b5acbc9","sourceNumber":203,"active":true,"points":[[0,600],[780,600],[780,1055],[0,1055]],"labelX":350,"labelY":827.5,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"f52b1700-2798-41b7-b6b1-f58f2792a1e1","sourceNumber":204,"active":true,"points":[[940,600],[1720,600],[1720,1055],[940,1055]],"labelX":1370,"labelY":827.5,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"f135132c-8d42-4d2c-b495-d4f31c13ea9b","sourceNumber":205,"active":true,"points":[[0,1055],[780,1055],[780,1510],[0,1510]],"labelX":350,"labelY":1282.5,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"94fab0e9-29c0-4ed7-96e6-e5f426e352eb","sourceNumber":206,"active":true,"points":[[940,1055],[1720,1055],[1720,1510],[940,1510]],"labelX":1370,"labelY":1282.5,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"298df49e-a105-4b84-ac8f-da84fe1564d2","sourceNumber":207,"active":true,"points":[[0,1510],[780,1510],[780,1965],[0,1965]],"labelX":350,"labelY":1737.5,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"1d9fc558-75bb-4451-ab28-eaad0937427f","sourceNumber":208,"active":true,"points":[[940,1510],[1720,1510],[1720,1965],[940,1965]],"labelX":1370,"labelY":1737.5,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"35055e85-a745-40a9-9c8e-9264a4b2ed0c","sourceNumber":209,"active":true,"points":[[0,1965],[555,1965],[555,2610],[0,2610]],"labelX":277.5,"labelY":2350,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"9836384c-fa45-4d94-9da5-900b0f07ad06","sourceNumber":210,"active":true,"points":[[555,2110],[1165,2110],[1165,2610],[555,2610]],"labelX":860,"labelY":2400,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"cc0d50e1-714b-407a-a9a8-3a985a2af5bf","sourceNumber":211,"active":true,"points":[[1165,1965],[1720,1965],[1720,2610],[1165,2610]],"labelX":1442.5,"labelY":2350,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"}],"context":[{"kind":"corridor","points":[[780,280],[940,280],[940,1965],[1165,1965],[1165,2110],[555,2110],[555,1965],[780,1965]],"fill":"#e1e5e8","stroke":"#8995a5"},{"kind":"stairs","points":[[660,0],[1060,0],[1060,280],[660,280]],"fill":"#dbe2ec","stroke":"#8995a5"}],"buildings":[{"label":"Лестница","points":[[660,0],[1060,0],[1060,280],[660,280]],"labelX":860,"labelY":145}],"geometryPolicy":"Нумерация и расположение апартаментов сверены с предоставленным поэтажным планом: четыре пары по сторонам коридора, затем три апартамента в нижнем ряду. Цветные контуры схематичны; точные размеры и границы помещений смотрите в исходном чертеже."},{"id":"hotel-floor-3","label":"Апарт-отель · этаж 3","viewBox":[-45,-45,1810,2700],"sourcePage":4,"summaryLabel":"Этаж 3 · 11 апартаментов · 301–311","units":[{"id":"b38087ae-2b09-4897-b340-10401ab6016c","sourceNumber":301,"active":true,"points":[[0,0],[660,0],[660,280],[780,280],[780,600],[0,600]],"labelX":350,"labelY":300,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"a19b714e-8f35-401c-b798-7a757fc0d167","sourceNumber":302,"active":true,"points":[[1060,0],[1720,0],[1720,600],[940,600],[940,280],[1060,280]],"labelX":1370,"labelY":300,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"f58e0912-6e47-448f-9af9-1088c2f8f223","sourceNumber":303,"active":true,"points":[[0,600],[780,600],[780,1055],[0,1055]],"labelX":350,"labelY":827.5,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"677cb80c-8373-440c-8559-575f3c197af4","sourceNumber":304,"active":true,"points":[[940,600],[1720,600],[1720,1055],[940,1055]],"labelX":1370,"labelY":827.5,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"1be9b9a7-3079-4777-93b7-726140104783","sourceNumber":305,"active":true,"points":[[0,1055],[780,1055],[780,1510],[0,1510]],"labelX":350,"labelY":1282.5,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"cf7237db-40eb-4339-8030-1fc42f55a662","sourceNumber":306,"active":true,"points":[[940,1055],[1720,1055],[1720,1510],[940,1510]],"labelX":1370,"labelY":1282.5,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"232509f9-907f-49c8-8898-3d37f8f15007","sourceNumber":307,"active":true,"points":[[0,1510],[780,1510],[780,1965],[0,1965]],"labelX":350,"labelY":1737.5,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"3a4e51b9-d6ea-43b9-97b2-aed243cd9b7b","sourceNumber":308,"active":true,"points":[[940,1510],[1720,1510],[1720,1965],[940,1965]],"labelX":1370,"labelY":1737.5,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"e4d53c96-3c36-4c84-903f-e9826dada109","sourceNumber":309,"active":true,"points":[[0,1965],[555,1965],[555,2610],[0,2610]],"labelX":277.5,"labelY":2350,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"795d35bb-56e6-4f37-bc50-54b23666e38a","sourceNumber":310,"active":true,"points":[[555,2110],[1165,2110],[1165,2610],[555,2610]],"labelX":860,"labelY":2400,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"},{"id":"87cd305b-ecf1-48b5-99d9-6c83333b31c4","sourceNumber":311,"active":true,"points":[[1165,1965],[1720,1965],[1720,2610],[1165,2610]],"labelX":1442.5,"labelY":2350,"polygonPrecision":"schematic apartment UI region; exact number/side/floor verified; internal room boundaries simplified"}],"context":[{"kind":"corridor","points":[[780,280],[940,280],[940,1965],[1165,1965],[1165,2110],[555,2110],[555,1965],[780,1965]],"fill":"#e1e5e8","stroke":"#8995a5"},{"kind":"stairs","points":[[660,0],[1060,0],[1060,280],[660,280]],"fill":"#dbe2ec","stroke":"#8995a5"}],"buildings":[{"label":"Лестница","points":[[660,0],[1060,0],[1060,280],[660,280]],"labelX":860,"labelY":145}],"geometryPolicy":"Нумерация и расположение апартаментов сверены с предоставленным поэтажным планом: четыре пары по сторонам коридора, затем три апартамента в нижнем ряду. Цветные контуры схематичны; точные размеры и границы помещений смотрите в исходном чертеже."}],"defaultGroup":"overview","labelFontSize":42,"unitStrokeWidth":3,"unitCountWord":["апартамент","апартамента","апартаментов"],"geometryPolicy":"Нумерация и расположение апартаментов сверены с предоставленным поэтажным планом: четыре пары по сторонам коридора, затем три апартамента в нижнем ряду. Цветные контуры схематичны; точные размеры и границы помещений смотрите в исходном чертеже."};
/* Costal Village and XO Nusa Dua share the same Sales site and villa numbering 1–12. */
{
 const coastalPlan=projectSiteplanGeometry["4d5d7b8e-986c-43c3-915f-f796ae7844a9"];
 const xoPlan=projectSiteplanGeometry["ebdb6b9e-218b-4da6-9479-eb009051a456"];
 const villaIds=["b1adff2b-41ca-418c-9f52-2f95f1eba05c", "4c53fb67-e884-4696-8990-06f3e4cb6459", "df63d908-8ed1-4fb8-94b8-07ede265982e", "105a8a7c-b618-471b-aabd-9894db8ff2bf", "00a3d17e-2681-4ce2-851c-25b245f75c7c", "2d8d4d1a-2075-462b-9438-4ab3fea4dd99", "652eaed3-868b-41ba-9e97-f7bda1fd7219", "f98f10f8-881b-4818-8fda-60de262dd694", "b2e1b288-bf96-4ca9-be85-e9dffcb5259e", "ab34849d-d45a-433a-ba35-76f96c0a9eb5", "5afc3a46-329f-44c6-9e54-632ca925acf0", "0aba7a30-84b8-4b49-b24e-d788c5f4ff71"];
 const group=coastalPlan.groups[0];
 xoPlan.groups[0].unmappedMessage="Для апартаментов доступны поэтажные планы, для вилл №1–12 — схема Costal Village. Выберите нужный раздел.";
 xoPlan.groups.push({
  ...group,id:"coastal-villas",label:"Costal Village · виллы",isOverview:false,
  summaryLabel:"Мастер-план Costal Village · виллы 1–12",viewBox:group.viewBox||coastalPlan.viewBox,
  context:group.context||coastalPlan.context,labelFontSize:coastalPlan.labelFontSize,unitStrokeWidth:coastalPlan.unitStrokeWidth,
  units:group.units.map(shape=>({...shape,id:villaIds[shape.sourceNumber-1]}))
 });
}


const projectSiteplanPalette={available:{fill:"#edf9f1",stroke:"#25945c"},booked:{fill:"#fff9df",stroke:"#d4aa19"},sold:{fill:"#f3edfc",stroke:"#9060bf"},resale:{fill:"#fff0e2",stroke:"#dd8429"},reserved:{fill:"#eef0f3",stroke:"#738096"},"owner-reserved":{fill:"#e9f2ff",stroke:"#3977ce"},"transfer-reserved":{fill:"#e6f7f6",stroke:"#15847a"},unknown:{fill:"#f1f4f8",stroke:"#8191a7"}};
function ProjectMasterplanCards({geometry,units,renderCard,renderList,scaleControl}){const byId=new Map(units.map(u=>[u.id,u])),allShapes=geometry.units||[],shapes=allShapes.filter(g=>byId.has(g.id)).sort((a,b)=>a.sourceNumber-b.sourceNumber),origin=allShapes.find(g=>g.sourceNumber===2),next=allShapes.find(g=>g.sourceNumber===3),groups=[{title:"Первая линия",from:shapes.some(g=>g.sourceNumber===1)?1:2,to:26},{title:"Вторая линия",from:shapes.some(g=>g.sourceNumber===27)?27:28,to:49},{title:"Третья линия",from:50,to:63}].filter(group=>shapes.some(g=>g.sourceNumber>=group.from&&g.sourceNumber<=group.to)),step=Math.abs((next?.labelX||0)-(origin?.labelX||0))||1;return n.jsxs("div",{className:"block-body",children:[n.jsxs(ai,{defaultValue:"grid",className:"unit-card-view-tabs",children:[n.jsxs(UnitCardViewHeader,{scaleControl,children:[n.jsx(ad,{value:"grid",children:"Шахматка"}),n.jsx(ad,{value:"list",children:"Список"})]}),n.jsxs(ac,{value:"grid",className:"unit-card-grid-panel",children:[n.jsx("p",{className:"muted-note",children:"Карточки расположены по линиям мастер-плана. Прокрутите вправо, чтобы увидеть остальные виллы."}),n.jsx("div",{className:"masterplan-card-scroll",style:{overflowX:"auto",paddingBottom:12},children:n.jsx("div",{style:{width:"max-content",minWidth:"100%"},children:groups.map(group=>{const row=shapes.filter(g=>g.sourceNumber>=group.from&&g.sourceNumber<=group.to),offset=Math.max(0,(row[0].labelX-(origin?.labelX||0))/step);return n.jsxs("section",{style:{marginBottom:24},children:[n.jsx("h3",{style:{position:"sticky",left:0,width:"fit-content",margin:"12px 0",fontSize:16},children:group.title+" · Виллы "+group.from+"–"+group.to+" · "+russianCount(row.length,"юнит","юнита","юнитов")}),n.jsx("div",{style:{display:"flex",gap:"var(--project-scaled-card-gap,10px)",marginLeft:"calc((var(--project-scaled-card-width,var(--unit-card-width)) + var(--project-scaled-card-gap,10px)) * "+offset.toFixed(3)+")"},children:row.map(g=>renderCard(byId.get(g.id)))})]},group.title)})})})]}),n.jsx(ac,{value:"list",children:renderList()})]})]})}
projectSiteplanGeometry["11701922-d218-4bbf-84dd-6d582ecf6601"]={"viewBox":[0,0,1100,600],"labelFontSize":22,"unitStrokeWidth":2,"sourceUrl":"https://drive.google.com/file/d/1DawWh9CzVo9sFFojtTgmL_JUTnkH2VA-/view","geometryPolicy":"Расположение по плану на десять апартаментов: коридор по центру, лестница и лифт справа. Контуры показаны схематично.","context":[{"kind":"road","points":[[60,270],[1025,270],[1025,350],[60,350]],"fill":"#e1e5e8"},{"points":[[945,270],[1025,270],[1025,350],[945,350]],"fill":"#cbd5e1"}],"groups":[{"id":"overview","label":"Общий мастер-план","units":[{"id":"210d5a36-2d6f-43e3-a5a8-2b1d914a9693","sourceNumber":1,"active":true,"points":[[300,730],[367,655],[500,767],[435,835]],"labelX":400.5,"labelY":746.75},{"id":"27fd5a38-8910-4bd5-bb81-172931ab55e4","sourceNumber":2,"active":true,"points":[[367,655],[435,577],[566,687],[500,767]],"labelX":467.0,"labelY":671.5},{"id":"231d042a-9ab5-4b68-a4ea-368000fd2ded","sourceNumber":3,"active":true,"points":[[435,577],[501,511],[631,622],[566,687]],"labelX":533.25,"labelY":599.25},{"id":"67b46b8b-6880-4255-bb6c-dfd72c633ce1","sourceNumber":4,"active":true,"points":[[501,511],[572,449],[694,570],[631,622]],"labelX":599.5,"labelY":538.0},{"id":"91f22d00-fca0-4c8a-bd67-b66bf01b9d1c","sourceNumber":5,"active":true,"points":[[572,449],[660,397],[756,559],[694,570]],"labelX":670.5,"labelY":493.75}],"viewBox":[230,130,970,780],"context":[{"kind":"road","points":[[448,865],[1208,390],[1208,413],[459,887]],"fill":"#e1e5e8"}],"buildings":[{"points":[[668,380],[1046,186],[1140,366],[756,559]],"labelX":900,"labelY":370,"label":"Апарт-отель · 30 апартаментов","targetGroup":"floor2"}],"sourceUrl":"https://drive.google.com/file/d/19nWn1OZ32v_Bu0NtMImIyrmCUSgw58CH/view#page=3","summaryLabel":"Общий план · 5 вилл и апарт-отель · 30 апартаментов","geometryPolicy":"Общий план из Album_Canggu_05.29.pdf, стр.3: пять вилл и апарт-отель. Порядок вилл 1–5 применён по шахматке Navigation Loyo Development, которую Екатерина предоставила и подтвердила 02.11.2026. Контуры схематические; старые номера 2–6 не использованы. Апарт-отель показан одним корпусом; 30 апартаментов доступны по этажам."},{"id":"floor2","label":"Апартаменты · этаж 2","units":[{"id":"403fe2c5-9876-4006-8bc7-fbb708b6eb8c","name":"25","floor":"2","sourceNumber":"25","row":0,"column":0,"labelX":145.0,"labelY":165.0,"points":[[60,60],[230,60],[230,270],[60,270]]},{"id":"40e89136-2c17-49a5-b6fb-0fd81860726e","name":"26","floor":"2","sourceNumber":"26","row":0,"column":1,"labelX":315.0,"labelY":165.0,"points":[[230,60],[400,60],[400,270],[230,270]]},{"id":"a9971446-168c-4cf4-ad88-119c146523e2","name":"27","floor":"2","sourceNumber":"27","row":0,"column":2,"labelX":485.0,"labelY":165.0,"points":[[400,60],[570,60],[570,270],[400,270]]},{"id":"f9220abc-4004-49ff-a501-d0c631fafa68","name":"28","floor":"2","sourceNumber":"28","row":0,"column":3,"labelX":655.0,"labelY":165.0,"points":[[570,60],[740,60],[740,270],[570,270]]},{"id":"f7c9bdb5-f3ed-4575-8d9c-8129c1975043","name":"29","floor":"2","sourceNumber":"29","row":0,"column":4,"labelX":842.5,"labelY":165.0,"points":[[740,60],[945,60],[945,270],[740,270]]},{"id":"ea148d86-baef-4373-8561-18a967d0a148","name":"24","floor":"2","sourceNumber":"24","row":1,"column":0,"labelX":145.0,"labelY":455.0,"points":[[60,350],[230,350],[230,560],[60,560]]},{"id":"85358d46-45fd-4cee-8b5d-d68266497030","name":"23","floor":"2","sourceNumber":"23","row":1,"column":1,"labelX":315.0,"labelY":455.0,"points":[[230,350],[400,350],[400,560],[230,560]]},{"id":"a0e7310e-8ef9-482f-9b5b-9317c62a0504","name":"22","floor":"2","sourceNumber":"22","row":1,"column":2,"labelX":485.0,"labelY":455.0,"points":[[400,350],[570,350],[570,560],[400,560]]},{"id":"3394a049-9caf-41ca-bb1e-5dd07d543870","name":"21","floor":"2","sourceNumber":"21","row":1,"column":3,"labelX":655.0,"labelY":455.0,"points":[[570,350],[740,350],[740,560],[570,560]]},{"id":"42af215c-14a0-4c8b-b223-ea829cfc076e","name":"20","floor":"2","sourceNumber":"20","row":1,"column":4,"labelX":842.5,"labelY":455.0,"points":[[740,350],[945,350],[945,560],[740,560]]}],"sourceUrl":"https://drive.google.com/file/d/19nWn1OZ32v_Bu0NtMImIyrmCUSgw58CH/view#page=8","geometryPolicy":"Типовая схема на десять апартаментов с текущей нумерацией. Контуры показаны схематично; коридор по центру, лестница и лифт справа."},{"id":"floor3","label":"Апартаменты · этаж 3","units":[{"id":"a314bd9c-5883-4ecc-87a4-b2c1e37c552a","name":"35","floor":"3","sourceNumber":"35","row":0,"column":0,"labelX":145.0,"labelY":165.0,"points":[[60,60],[230,60],[230,270],[60,270]]},{"id":"79fe2500-02b0-420f-b6c1-c393106c2417","name":"36","floor":"3","sourceNumber":"36","row":0,"column":1,"labelX":315.0,"labelY":165.0,"points":[[230,60],[400,60],[400,270],[230,270]]},{"id":"7538e1f9-1bb5-4d4a-b2b2-b6bce27c2e7e","name":"37","floor":"3","sourceNumber":"37","row":0,"column":2,"labelX":485.0,"labelY":165.0,"points":[[400,60],[570,60],[570,270],[400,270]]},{"id":"f9954a9b-e146-44c2-985a-966fb8d9d4f7","name":"38","floor":"3","sourceNumber":"38","row":0,"column":3,"labelX":655.0,"labelY":165.0,"points":[[570,60],[740,60],[740,270],[570,270]]},{"id":"b09100c7-fc2f-4830-87e4-83827f1f22ab","name":"39","floor":"3","sourceNumber":"39","row":0,"column":4,"labelX":842.5,"labelY":165.0,"points":[[740,60],[945,60],[945,270],[740,270]]},{"id":"4411ebf8-aabc-4cb9-a2c6-ac1646894b34","name":"34","floor":"3","sourceNumber":"34","row":1,"column":0,"labelX":145.0,"labelY":455.0,"points":[[60,350],[230,350],[230,560],[60,560]]},{"id":"c1ee6b26-1f50-4d5c-bc97-7b8f6a543d71","name":"33","floor":"3","sourceNumber":"33","row":1,"column":1,"labelX":315.0,"labelY":455.0,"points":[[230,350],[400,350],[400,560],[230,560]]},{"id":"8b57717a-5756-4b1b-9e79-859bbe7db6f0","name":"32","floor":"3","sourceNumber":"32","row":1,"column":2,"labelX":485.0,"labelY":455.0,"points":[[400,350],[570,350],[570,560],[400,560]]},{"id":"61cb9d91-d3f2-4636-9288-bf83ef289fa1","name":"31","floor":"3","sourceNumber":"31","row":1,"column":3,"labelX":655.0,"labelY":455.0,"points":[[570,350],[740,350],[740,560],[570,560]]},{"id":"2dddb47e-9b2a-474b-b7a6-d6116ec3cff4","name":"30","floor":"3","sourceNumber":"30","row":1,"column":4,"labelX":842.5,"labelY":455.0,"points":[[740,350],[945,350],[945,560],[740,560]]}],"sourceUrl":"https://drive.google.com/file/d/19nWn1OZ32v_Bu0NtMImIyrmCUSgw58CH/view#page=8","geometryPolicy":"Типовая схема на десять апартаментов с текущей нумерацией. Контуры показаны схематично; коридор по центру, лестница и лифт справа."},{"id":"floor4","label":"Апартаменты · этаж 4","units":[{"id":"b2b05027-22e0-44bb-86f9-acf278a74599","name":"45","floor":"4","sourceNumber":"45","row":0,"column":0,"labelX":145.0,"labelY":165.0,"points":[[60,60],[230,60],[230,270],[60,270]]},{"id":"9e6c474f-90bb-4b67-ba52-635ca2a548f0","name":"46","floor":"4","sourceNumber":"46","row":0,"column":1,"labelX":315.0,"labelY":165.0,"points":[[230,60],[400,60],[400,270],[230,270]]},{"id":"f270586a-d268-475f-b8a0-384f7c14a8b5","name":"47","floor":"4","sourceNumber":"47","row":0,"column":2,"labelX":485.0,"labelY":165.0,"points":[[400,60],[570,60],[570,270],[400,270]]},{"id":"8362a63b-21c3-41e4-9005-7d76110beaab","name":"48","floor":"4","sourceNumber":"48","row":0,"column":3,"labelX":655.0,"labelY":165.0,"points":[[570,60],[740,60],[740,270],[570,270]]},{"id":"6395717d-ff14-4299-b4ba-b22dd6dd66a2","name":"49","floor":"4","sourceNumber":"49","row":0,"column":4,"labelX":842.5,"labelY":165.0,"points":[[740,60],[945,60],[945,270],[740,270]]},{"id":"e099e770-881f-4c9d-944e-c108506057d7","name":"44","floor":"4","sourceNumber":"44","row":1,"column":0,"labelX":145.0,"labelY":455.0,"points":[[60,350],[230,350],[230,560],[60,560]]},{"id":"28cf6687-d8c4-4aa5-ace6-70759a1a3732","name":"43","floor":"4","sourceNumber":"43","row":1,"column":1,"labelX":315.0,"labelY":455.0,"points":[[230,350],[400,350],[400,560],[230,560]]},{"id":"bccbd23e-e915-4d9d-8ca3-027f175c6ce8","name":"42","floor":"4","sourceNumber":"42","row":1,"column":2,"labelX":485.0,"labelY":455.0,"points":[[400,350],[570,350],[570,560],[400,560]]},{"id":"8fcc6291-44bd-43e6-91ed-876b68ab5d7c","name":"41","floor":"4","sourceNumber":"41","row":1,"column":3,"labelX":655.0,"labelY":455.0,"points":[[570,350],[740,350],[740,560],[570,560]]},{"id":"19d6d3ec-7f3d-407c-b1e3-04bf488bb41a","name":"40","floor":"4","sourceNumber":"40","row":1,"column":4,"labelX":842.5,"labelY":455.0,"points":[[740,350],[945,350],[945,560],[740,560]]}],"sourceUrl":"https://drive.google.com/file/d/1DawWh9CzVo9sFFojtTgmL_JUTnkH2VA-/view"},{"id":"villas","label":"Виллы","units":[{"id":"210d5a36-2d6f-43e3-a5a8-2b1d914a9693","sourceNumber":1,"active":true,"points":[[300,730],[367,655],[500,767],[435,835]],"labelX":400.5,"labelY":746.75},{"id":"27fd5a38-8910-4bd5-bb81-172931ab55e4","sourceNumber":2,"active":true,"points":[[367,655],[435,577],[566,687],[500,767]],"labelX":467.0,"labelY":671.5},{"id":"231d042a-9ab5-4b68-a4ea-368000fd2ded","sourceNumber":3,"active":true,"points":[[435,577],[501,511],[631,622],[566,687]],"labelX":533.25,"labelY":599.25},{"id":"67b46b8b-6880-4255-bb6c-dfd72c633ce1","sourceNumber":4,"active":true,"points":[[501,511],[572,449],[694,570],[631,622]],"labelX":599.5,"labelY":538.0},{"id":"91f22d00-fca0-4c8a-bd67-b66bf01b9d1c","sourceNumber":5,"active":true,"points":[[572,449],[660,397],[756,559],[694,570]],"labelX":670.5,"labelY":493.75}],"sourceUrl":"https://drive.google.com/file/d/19nWn1OZ32v_Bu0NtMImIyrmCUSgw58CH/view#page=3","viewBox":[230,130,970,780],"context":[{"kind":"road","points":[[448,865],[1208,390],[1208,413],[459,887]],"fill":"#e1e5e8"}],"summaryLabel":"Виллы · 5","geometryPolicy":"Общий план из Album_Canggu_05.29.pdf, стр.3: пять вилл и апарт-отель. Порядок вилл 1–5 применён по шахматке Navigation Loyo Development, которую Екатерина предоставила и подтвердила 02.11.2026. Контуры схематические; старые номера 2–6 не использованы. Апарт-отель показан одним корпусом; 30 апартаментов доступны по этажам."}],"defaultGroup":"overview"};
function MasterplanOverviewPanels({geometry,group,units,onSelect,statusClass,statusLabel,onGroup}){
 const byId=new Map(units.map(u=>[u.id,u]));
 return n.jsxs("div",{children:[n.jsx("p",{className:"muted-note",children:group.overviewNotice}),n.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:16},children:group.overviewPanels.map(id=>{const pane=geometry.groups.find(g=>g.id===id),shapes=(pane.units||[]).filter(g=>g.active!==false&&byId.has(g.id));return n.jsxs("section",{style:{border:"1px solid #dce4f0",borderRadius:12,padding:14,minWidth:0},children:[n.jsx(F,{variant:"outline",onClick:()=>onGroup(id),children:pane.label}),pane.unmappedMessage?n.jsx("p",{className:"muted-note",children:pane.unmappedMessage}):n.jsx("svg",{viewBox:(pane.viewBox||geometry.viewBox).join(" "),role:"group","aria-label":"Обзор · "+pane.label,style:{width:"100%",height:260,display:"block",marginTop:12},children:shapes.map(g=>{const u=byId.get(g.id),palette=projectSiteplanPalette[statusClass(unitDisplayStatus(u))]||projectSiteplanPalette.unknown,open=()=>onSelect(u);return n.jsxs("g",{role:"button",tabIndex:0,"aria-label":unitCardHeading(u)+" · "+statusLabel(unitDisplayStatus(u)),onClick:open,onKeyDown:e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open();}},style:{cursor:"pointer"},children:[n.jsx("polygon",{points:g.points.map(p=>p.join(",")).join(" "),fill:palette.fill,stroke:palette.stroke,strokeWidth:geometry.unitStrokeWidth||1.5}),n.jsx("text",{x:g.labelX,y:g.labelY,textAnchor:"middle",dominantBaseline:"central",fontSize:geometry.labelFontSize||13,fill:"#24374d",children:String(g.sourceNumber||u.data.name)})]},g.id)})}),n.jsx("p",{className:"muted-note",children:pane.summaryLabel||(shapes.length?"На схеме: "+russianCount(shapes.length,"юнит","юнита","юнитов"):"Расположение номеров уточняется")})]},id)})})]});
}

function ProjectSiteplan({project,units,onSelect,statusClass,statusLabel,legacy,renderCard,renderList,scaleControl}){
 const geometry=projectSiteplanGeometry[project.id],[zoom,setZoom]=C.useState(1),[selectedGroup,setSelectedGroup]=C.useState(geometry.defaultGroup||geometry.groups?.[0]?.id||""),group=geometry.groups?.find(g=>g.id===selectedGroup)||geometry.groups?.[0],viewBox=group?.viewBox||geometry.viewBox,shapes=group?.units||geometry.units||[],byId=new Map(units.map(u=>[u.id,u])),useInventoryForExcludedShapes=project.id==="72dece04-8cba-44e5-8cb2-c88a7cc15354",activeShapes=shapes.filter(g=>(g.active!==false||useInventoryForExcludedShapes)&&byId.has(g.id)),excludedShapes=shapes.filter(g=>g.active===false&&(!useInventoryForExcludedShapes||!byId.has(g.id))),points=p=>Array.isArray(p)?p.map(v=>Array.isArray(v)?v.join(","):v).join(" "):p,countLabel=geometry.unitCountWord?russianCount(activeShapes.length,...geometry.unitCountWord):russianCount(activeShapes.length,"юнит","юнита","юнитов");
 return n.jsxs(ai,{defaultValue:"legacy",children:[n.jsxs(ar,{children:[n.jsx(ad,{value:"legacy",children:"Шахматка и список"}),n.jsx(ad,{value:"masterplan",children:"Мастер-план"})]}),n.jsx(ac,{value:"legacy",children:project.id==="72dece04-8cba-44e5-8cb2-c88a7cc15354"?n.jsx(ProjectMasterplanCards,{geometry,units,renderCard,renderList,scaleControl}):legacy}),n.jsxs(ac,{value:"masterplan",children:[geometry.groups?.length>0&&n.jsx("div",{role:"group","aria-label":"Разделы мастер-плана",style:{display:"flex",gap:8,flexWrap:"wrap",margin:"16px 0 12px"},children:geometry.groups.map(g=>n.jsx(F,{variant:g.id===(group?.id)?"default":"outline",size:"sm",onClick:()=>setSelectedGroup(g.id),children:g.label},g.id))}),n.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,flexWrap:"wrap",margin:"16px 0 12px"},children:[n.jsx("p",{style:{margin:0,color:"#61738e",fontSize:14},children:group?.summaryLabel||(group?.unmappedMessage?"Сопоставление номеров уточняется":"Расположение по мастер-плану • "+countLabel)}),n.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[!group?.unmappedMessage&&!group?.overviewPanels&&n.jsx(F,{variant:"outline",size:"sm",onClick:()=>setZoom(zoom===1?2:1),"aria-label":zoom===1?"Увеличить мастер-план вдвое":"Вместить мастер-план",children:zoom===1?"Увеличить ×2":"Вместить"}),!group?.unmappedMessage&&zoom!==1&&n.jsx(F,{variant:"ghost",size:"sm",onClick:()=>setZoom(1),children:"Сбросить масштаб"}),(group?.sourceUrl||geometry.sourceUrl)&&n.jsx("a",{href:(group?.sourceUrl||geometry.sourceUrl),target:"_blank",rel:"noopener noreferrer",onClick:event=>event.stopPropagation(),style:{fontSize:14},children:"Открыть мастер-план ↗"}),geometry.geometryEvidenceUrl&&n.jsx("a",{href:geometry.geometryEvidenceUrl,target:"_blank",rel:"noopener noreferrer",onClick:event=>event.stopPropagation(),style:{fontSize:14},children:"Схема нумерации ↗"})]})]}),n.jsx("style",{children:".project-masterplan .masterplan-unit{cursor:pointer;outline:none}.project-masterplan .masterplan-unit:focus .masterplan-footprint,.project-masterplan .masterplan-unit:hover .masterplan-footprint{stroke:#265de5;stroke-width:3.5;filter:drop-shadow(0 2px 3px #20365635)}"}),group?.overviewPanels?n.jsx(MasterplanOverviewPanels,{geometry,group,units,onSelect,statusClass,statusLabel,onGroup:setSelectedGroup}):group?.unmappedMessage?n.jsx("p",{className:"muted-note",children:group.unmappedMessage}):n.jsx("div",{className:"project-masterplan",style:{overflow:"auto",maxHeight:"min(78vh,1000px)",border:"1px solid #dce4f0",borderRadius:12,background:"#f8fafc"},children:n.jsxs("svg",{viewBox:viewBox.join(" "),role:"group","aria-label":"Мастер-план проекта "+project.data.name+(group?" · "+group.label:""),style:{width:zoom===1?"100%":"200%",height:zoom===1?"min(78vh,1000px)":"auto",minWidth:zoom===1?900:1800,maxWidth:"none",display:"block"},children:[n.jsx("rect",{x:viewBox[0],y:viewBox[1],width:viewBox[2],height:viewBox[3],fill:"#f8faf6"}),(group?.context||geometry.context||[]).map((shape,i)=>n.jsx(shape.d?"path":"polygon",{...(shape.d?{d:shape.d}:{points:points(shape.points)}),fill:shape.fill||(shape.kind==="road"?"#e1e5e8":"none"),stroke:shape.stroke||"#c7d0d3",strokeWidth:shape.strokeWidth||1},"context-"+i)),(group?.buildings||[]).map((b,i)=>n.jsxs("g",{role:b.targetGroup?"button":"group",tabIndex:b.targetGroup?0:undefined,"aria-label":b.label,onClick:b.targetGroup?()=>setSelectedGroup(b.targetGroup):undefined,onKeyDown:b.targetGroup?e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setSelectedGroup(b.targetGroup);}}:undefined,style:{cursor:b.targetGroup?"pointer":"default"},children:[n.jsx("polygon",{points:points(b.points),fill:"#e7edff",stroke:"#6a83ca",strokeWidth:2}),n.jsx("text",{x:b.labelX,y:b.labelY,textAnchor:"middle",fontSize:15,fill:"#24374d",paintOrder:"stroke",stroke:"#fff",strokeWidth:4,children:b.label})]},"building-"+i)),excludedShapes.map(g=>n.jsx("polygon",{points:points(g.points),fill:"#f1f3f4",stroke:"#b7c0c8",strokeWidth:1,strokeDasharray:"4 4","aria-hidden":"true"},g.id)),activeShapes.map(g=>{const unit=byId.get(g.id),status=statusClass(unitDisplayStatus(unit)),palette=projectSiteplanPalette[status]||projectSiteplanPalette.unknown,label=unitCardHeading(unit)+" · "+statusLabel(unitDisplayStatus(unit)),open=()=>onSelect(unit);return n.jsxs("g",{className:"masterplan-unit "+status,role:"button",tabIndex:0,"aria-label":label,onClick:event=>{event.stopPropagation();open()},onKeyDown:event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();event.stopPropagation();open()}},children:[n.jsx("title",{children:label+(unit.data.area?" · "+unit.data.area+" м²":"")}),n.jsx("polygon",{className:"masterplan-footprint",points:points(g.points),fill:palette.fill,stroke:palette.stroke,strokeWidth:(group?.unitStrokeWidth||geometry.unitStrokeWidth)||1.5}),(g.parts||[]).map((part,i)=>n.jsx(part.d?"path":"polygon",{...(part.d?{d:part.d}:{points:points(part.points)}),fill:part.kind==="pool"?"#bbe5ec":part.fill||"#ffffff80",stroke:part.kind==="pool"?"#65afc0":part.stroke||"#ffffffb0",strokeWidth:.7,pointerEvents:"none"},i)),n.jsx("text",{x:g.labelX,y:g.labelY,transform:g.labelRotation?"rotate("+g.labelRotation+" "+g.labelX+" "+g.labelY+")":undefined,textAnchor:"middle",dominantBaseline:"central",fill:"#24374d",fontSize:(group?.labelFontSize||geometry.labelFontSize)||13,fontWeight:650,paintOrder:"stroke",stroke:"#ffffffdd",strokeWidth:2,pointerEvents:"none",children:String(g.sourceNumber||unit.data.name.replace(/^(Вилла|Villa|Апартамент|Apartment|Пентхаус|Penthouse)\s*/i,""))})]},unit.id)})]})}),excludedShapes.length>0&&n.jsx("p",{style:{fontSize:13,color:"#718096",margin:"8px 0 0"},children:"Пунктиром — "+excludedShapes.length+" позиции, исключённые из учёта."}),!group?.unmappedMessage&&geometry.geometryPolicy&&n.jsx("p",{style:{fontSize:13,color:"#718096",margin:"8px 0 0"},children:group?.geometryPolicy||geometry.geometryPolicy})]})]})}
const projectClientSearchCache=new WeakMap();function projectClientSearchText(project,rows){let out=projectClientSearchCache.get(rows);if(!out){out=new Map;const byId=new Map(rows.map(r=>[r.id,r])),add=(id,values)=>{if(!id)return;let a=out.get(id)||[];a.push(...values.filter(Boolean));out.set(id,a);},projectOf=r=>r.data.project||byId.get(r.data.block)?.data.project;for(const r of rows){if(r.data.catalogExcluded==="Да"||(r.kind==="unit"&&r.data.inventoryStatus==="Не существует"))continue;if(r.kind==="project")add(r.id,[r.data.name,portfolioProjectDisplayName(r)]);else if(r.kind==="block")add(r.data.project,[r.data.name]);else if(r.kind==="unit")add(projectOf(r),[r.data.name,r.data.clientNameSource,r.data.clientSourceText]);else if(r.kind==="historicalUnit")add(r.data.project,[r.data.name,r.data.clientNames,r.data.destinationText]);else if(r.kind==="deal"){const u=byId.get(r.data.unit),c=byId.get(r.data.client);if(u&&c&&u.data.catalogExcluded!=="Да"&&u.data.inventoryStatus!=="Не существует")add(projectOf(u),[c.data.name,c.data.firstName,c.data.lastName,c.data.fullName]);}}for(const [id,values]of out)out.set(id,values.join(" ").toLowerCase());projectClientSearchCache.set(rows,out);}return out.get(project.id)||String(project.data.name||"").toLowerCase();}

function SearchNavButton({active,onSelect}){
 const sidebar=eM();
 return n.jsx(eB,{children:n.jsxs(eO,{className:"sidebar-search",isActive:active,"aria-label":"Поиск", "aria-description":"клиент, проект или юнит",onClick:()=>{
  if(sidebar.isMobile)sidebar.setOpenMobile(false);
  onSelect();
 },children:[n.jsx(ef.A,{}),n.jsxs("span",{className:"sidebar-search-label",children:[n.jsx("span",{children:"Поиск"}),n.jsx("small",{children:"клиент, проект или юнит"})]})]})});
}

function PortfolioUnitTile({title,context,description,statusClass,statusLabel,price,personLabel,personName,onOpen,style}){
 return n.jsxs("button",{type:"button",className:"unit-tile "+statusClass,style,onClick:onOpen,children:[
  n.jsx("strong",{children:title}),
  context&&n.jsx("span",{children:context}),
  n.jsx("span",{children:description}),
  n.jsx("span",{className:"badge unit-status "+statusClass,children:statusLabel}),
  price,n.jsxs("span",{className:"unit-sale-price",style:{borderTop:"none",paddingTop:0,marginTop:8},children:[
   n.jsx("span",{children:personLabel}),n.jsx("small",{className:"source-client",style:{margin:0},children:personName||"—"})
  ]})
 ]});
}

function clientSearchDayNumber(date) {
 if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
 const ms = Date.parse(date + "T00:00:00Z");
 return Number.isFinite(ms) && new Date(ms).toISOString().slice(0,10) === date ? ms / 86400000 : null;
}

function clientSearchSourceDates(rows) {
 const snapshot = sourceOverdueRecord(rows);
 const dates = new Map();
 const byId = new Map(rows.map(row => [row.id,row]));
 for (const line of snapshot?.data.rows || []) {
  const matches = line.typedDailyPointMatches || [];
  if (!matches.length || !sourceOverdueActive(line) || line.classification === "invalidSourceDate") continue;
  for (const match of matches) {
   const id = match.payment;
   if (!id) continue;
   const payment = byId.get(id);
   const deal = byId.get(match.dealId);
   const date = line.dueDate;
   const cents = Math.round(Number(line.amountUSD) * 100);
   const valid = matches.length === 1 && clientSearchDayNumber(date) !== null &&
    payment?.kind === "payment" && deal?.kind === "deal" && payment.data.deal === deal.id &&
    match.unitId === deal.data.unit && match.clientId === deal.data.client &&
    cents > 0 && cents === Math.round(y(rows,payment) * 100) &&
    cents === Math.round(Number(match.pointRemaining) * 100);
   // Multiple source rows for one payment cannot establish one schedule point.
   dates.set(id, valid && !dates.has(id) ? {date, originalDue:clientSearchDayNumber(line.originalDateT) === null ? "" : line.originalDateT, classification:line.classification || ""} : null);
  }
 }
 return dates;
}

function clientSearchUnitModel(rows,entry,sourceDates,today) {
 const {deal,unit} = entry;
 if (!deal || deal.data.unit !== unit?.id || !["Действует","Завершена"].includes(deal.data.status)) return null;
 const totals = aD(rows,deal);
 const day = clientSearchDayNumber(today);
 const receiptsByPayment = new Map();
 for (const row of totals.principalReceipts) {
  if (row.data.status !== "Подтверждено") continue;
  const id = row.data.payment;
  if (!receiptsByPayment.has(id)) receiptsByPayment.set(id,[]);
  receiptsByPayment.get(id).push(row);
 }
 const payments = [];
 let scheduledCents = 0, overdueCents = 0, sourceCents = 0, uncertainDates = false;
 for (const payment of totals.payments) {
  const data = payment.data;
  if (data.purpose === "Штраф" || isSupersededPayment(payment) ||
      String(data.sourceKey || "").startsWith("budget-adjustment-anchor:") ||
      ["Перевложены в новый Green Village","К перевложению"].includes(data.status)) continue;
  const amount = budgetAmount(payment), remaining = y(rows,payment);
  const handoverAgreement = handoverPaymentArrangement(rows,payment);
  const contractDate = v(rows,payment);
  const dueDay = clientSearchDayNumber(contractDate);
  const due = dueDay === null ? "" : contractDate;
  const evidence = handoverAgreement||data.noticePeriodDays===30 ? null : sourceDates.get(payment.id);
  const sourceDue = due ? "" : (evidence?.date || "");
  const sourceOriginalDue = evidence?.originalDue || "", sourceClassification = evidence?.classification || "";
  const sourceDay = clientSearchDayNumber(sourceDue);
  const days = remaining > 0 && day !== null && dueDay !== null ? Math.max(0,day-dueDay) : null;
  const sourceDays = remaining > 0 && day !== null && sourceDay !== null ? Math.max(0,day-sourceDay) : null;
  const cents = Math.round(remaining * 100);
  scheduledCents += cents;
  if (days > 0) overdueCents += cents;
  if (sourceDays > 0) sourceCents += cents;
  if (remaining > 0 && !due && !handoverAgreement) {
   const stage = data.rule === "Этап" && rows.find(row=>row.kind==="stage" && row.id===data.stage);
   if (data.noticePeriodDays!==30&&(!stage || stage.data.status === "Завершён")) uncertainDates = true;
  }
  const receipts = (receiptsByPayment.get(payment.id) || []).sort((a,b)=>String(a.data.date||"").localeCompare(String(b.data.date||"")));
  payments.push({payment,due,sourceDue,sourceOriginalDue,sourceClassification,month:data.month || "",amount,remaining,receipts,days,sourceDays,handoverAgreement});
 }
 const price = deal.data.price;
 if(price===null||price===undefined||price===""||!Number.isFinite(Number(price)))totals.remaining=null;
 const allocationReliable = price !== null && price !== undefined && price !== "" && Number.isFinite(Number(price)) &&
  Number(price) >= 0 && scheduledCents === Math.round(totals.remaining*100);
 payments.sort((a,b)=>(a.due||a.sourceDue||a.month||"9999").localeCompare(b.due||b.sourceDue||b.month||"9999") || a.payment.id.localeCompare(b.payment.id));
 return {totals,payments,allocationReliable,uncertainDates,
  overdue: day !== null && allocationReliable && !uncertainDates ? overdueCents/100 : null,
  sourceOverdue: day !== null && allocationReliable && sourceCents > 0 ? sourceCents/100 : null};
}

function csMoney(value){
 return Number.isFinite(value)?g(value)+" USD":"Нет данных";
}
function clientSearchText(value){
 const cyrillic={а:"a",б:"b",в:"v",г:"g",д:"d",е:"e",ё:"e",ж:"zh",з:"z",и:"i",й:"i",к:"k",л:"l",м:"m",н:"n",о:"o",п:"p",р:"r",с:"s",т:"t",у:"u",ф:"f",х:"kh",ц:"ts",ч:"ch",ш:"sh",щ:"shch",ъ:"",ы:"y",ь:"",э:"e",ю:"yu",я:"ya",і:"i",ї:"yi",є:"ye",ґ:"g"};
 return String(value??"").toLowerCase().replace(/[а-яёіїєґ]/g,char=>cyrillic[char]).normalize("NFD").replace(/\p{M}/gu,"");
}
function clientNameSearchKey(value){
 return clientSearchText(value)
  .replace(/\bye(?=[a-z])/g,"e").replace(/shch|sch/g,"sh").replace(/tch/g,"ch")
  .replace(/kh|(?<=a)h(?=in\b)/g,"k").replace(/ph/g,"f").replace(/x/g,"ks").replace(/y/g,"i")
  .replace(/sz/g,"sh").replace(/w(?=sk[ia]\b)/g,"v")
  .replace(/([a-z])\1+/g,"$1")
  .replace(/\b[ao]leksand(?:e)?r\b/g,"aleksandr")
  .replace(/\bandrei?\b/g,"andri").replace(/\bev[gh]eni?\b/g,"evgeni")
  .replace(/\b(?:sergei|sergi|serhi)\b/g,"sergei")
  .replace(/\bfed[io]r\b/g,"fedor").replace(/\b[gh]aidai\b/g,"haidai");
}

function clientSearchMatches(text,nameKey,tokens){
 return tokens.length>0&&tokens.every(token=>text.includes(token)||
  (nameKey&&/^[a-z]{3,}$/.test(token)&&nameKey.includes(clientNameSearchKey(token))));
}

function clientSearchExactName(value){
 const words=clientSearchText(value).match(/[a-z]+/g)||[];
 return words.length>=2?words.sort().join(" "):"";
}

function ClientSearchPayments({model,finance,ledger,schedule=[]}){
 const payments=model?.payments||[];
 const cash=finance?.cash||[];
 const dateText=value=>value?constructionDateText(value):"Дата уточняется";
 const plans=finance?finance.plan.map(row=>({
  key:"plan-"+row.sourceRow,kind:"plan",date:row.dueDate,label:row.article||"Платёж по графику",amount:row.amountUSD,
  dateLabel:row.handoverAgreement?handoverAgreementLabel(row.handoverAgreement):"",
  note:row.handoverAgreement?handoverArrangementCaption(row.handoverAgreement):row.verifiedContractDueDate&&row.verifiedContractDueDate!==row.dueDate?"По договору — "+dateText(row.verifiedContractDueDate):
   !row.dueDate&&row.sourceDueDate?"Дата в плане — "+row.sourceDueDate:""
 })):model?payments.map(({payment,due,sourceDue,month,amount,remaining,handoverAgreement})=>({
  key:payment.id,kind:"plan",date:due||sourceDue||(month?month+"-01":""),
  dateLabel:handoverAgreement?handoverAgreementLabel(handoverAgreement):due||sourceDue?dateText(due||sourceDue):
   payment.data.noticePeriodDays===30?"Через 30 дней после уведомления":month?w(month):payment.data.rule==="Этап"?"По завершении этапа":"",
  label:payment.data.name||"Платёж по графику",amount,
  note:handoverAgreement?handoverArrangementCaption(handoverAgreement):remaining>0&&Math.abs(remaining-amount)>=0.01?"Осталось оплатить "+csMoney(remaining):remaining===0?"Оплачено":""
 })):schedule.map(point=>({
  key:point.key,kind:"plan",date:point.dueDate,amount:point.amount,
  dateLabel:point.rule==="Дата"?dateText(point.dueDate):"Этап "+point.stageNumber+" · "+russianCount(point.noticeDays,"день","дня","дней")+" после уведомления",
  label:"Платёж по договору",note:point.terms
 }));
 const cashRows=cash.map(row=>({
  key:"receipt-"+row.sourceRow,kind:row.amountUSD<0?"refund":"receipt",date:row.date,
  label:row.article||"Поступление",amount:row.amountUSD,
  note:{commissionTransit:"Комиссия на транзитном счёте",futurePaidDate:"Дата записи требует сверки"}[ledger?.cashExceptions.get(row.sourceRow)]||""
 }));
 const recordedReceipts=[...new Map(payments.flatMap(item=>item.receipts).map(receipt=>[receipt.id,receipt])).values()];
 const dealReceipts=recordedReceipts.flatMap(receipt=>{
  const method=receipt.data.method||"Деньги";
  if(method==="Деньги"&&cash.length)return [];
  const amount=budgetAmount(receipt);
  return [{key:receipt.id,date:receipt.data.date,kind:method==="Деньги"?(amount<0?"refund":"receipt"):method==="Зачёт"?"credit":"adjustment",
   label:method==="Деньги"?"Подтверждено в карточке сделки":method,amount}];
 });
 const entries=[...plans,...cashRows,...dealReceipts].sort((a,b)=>(a.date||"9999").localeCompare(b.date||"9999")||a.key.localeCompare(b.key));
 if(!entries.length)return null;
 const labels={plan:"По графику",receipt:"Поступление",refund:"Возврат",credit:"Зачёт",adjustment:"Корректировка"};
 return n.jsxs("details",{className:"client-search-payments",children:[
  n.jsx("summary",{children:"График и поступления"}),
  n.jsx("div",{className:"project-finance-table-scroll",children:n.jsxs("table",{className:"project-finance-table cs-payment-table","aria-label":"График и поступления",children:[
   n.jsx("thead",{children:n.jsx("tr",{children:["Дата","Операция","Сумма, USD"].map(label=>n.jsx("th",{scope:"col",children:label},label))})}),
   n.jsx("tbody",{children:entries.map(row=>n.jsxs("tr",{children:[
    n.jsx("td",{children:row.dateLabel||dateText(row.date)}),
    n.jsxs("td",{children:[n.jsx("span",{className:"cs-payment-kind cs-payment-"+row.kind,children:labels[row.kind]}),
     n.jsx("span",{children:row.label}),row.note&&n.jsx("small",{children:row.note})]}),
    n.jsx("td",{className:"amount",children:g(row.amount)})
   ]},row.key))})
  ]})})
 ]});
}

function clientSearchSourceLink(url,label){
 const link=String(url||"").split(/\s+/)[0];
 return /^https:\/\//i.test(link)?n.jsx("a",{className:"cs-link",href:link,target:"_blank",rel:"noopener noreferrer",children:label+" ↗"}):null;
}

function portfolioDocumentUrls(value){
 return [...new Set(String(value||"").match(/https:\/\/[^\s<>"')]+/gi)||[])];
}

function clientSearchDealLink(deal,reviewedDocuments){
 const data=deal?.data;
 if(!data)return null;
 const contract=portfolioDocumentUrls(data.contractDocument);
 const addenda=portfolioDocumentUrls(data.constructionAddendum).filter(href=>!contract.includes(href));
 const signed=clientSearchSignedDocuments(reviewedDocuments);
 const byUrl=new Map((Array.isArray(reviewedDocuments)?reviewedDocuments:[]).filter(doc=>doc?.url).map(doc=>[doc.url,doc]));
 const reviewed=[...byUrl.values()].filter(doc=>!contract.includes(doc.url)&&!addenda.includes(doc.url));
 const folder=portfolioDocumentUrls(data.documentFolder)[0]||String(data.notes||"").match(/(?:^|\n)Договор:\s*(https:\/\/\S+)/)?.[1];
 const latestContract=signed.find(doc=>doc.role==="signedContract");
 const signedAddenda=signed.filter(doc=>doc.role==="signedAddendum"&&(!latestContract||doc.date>=latestContract.date));
 const documentPath=url=>url.split(/[?#]/,1)[0];
 const amendmentPaths=new Set(signedAddenda.map(doc=>documentPath(doc.url)));
 const primary=latestContract?[latestContract.url]:contract.filter(url=>!amendmentPaths.has(documentPath(url)));
 const supplemental=signedAddenda.length?signedAddenda.map(doc=>doc.url):addenda;
 const links=[
  ...primary.map((url,index)=>[url,byUrl.get(url)?.label||(index===0?"Договор":"Документ "+(index+1))]),
  ...supplemental.map((url,index)=>[url,byUrl.get(url)?.label||(supplemental.length===1?"Доп. соглашение":"Доп. соглашение "+(index+1))]),
  ...reviewed.filter(doc=>!primary.includes(doc.url)&&!supplemental.includes(doc.url)&&(!latestContract||!["signedContract","signedAddendum"].includes(doc.role))).map(doc=>[doc.url,doc.label||"Документ сделки"]),
  ...(!contract.length&&folder?[[folder,"Документы сделки"]]:[])
 ];
 return links.length?n.jsx("span",{className:"cs-links",children:links.map(([url,label])=>n.jsx("span",{children:clientSearchSourceLink(url,label)},url))}):null;
}

const clientSearchExpenseFields=[
 ["agency","Агентские комиссии"],
 ["salesBonus","Бонусы отделу продаж"],
 ["dividends","Дивиденды"],
 ["operationsBonus","Бонусы операционному отделу"]
];

function ClientSearchExpenses({entry,asOfDate}){
 const available=Number.isFinite(entry?.total);
 return n.jsxs("section",{className:"client-search-expenses","aria-label":"Расходы по клиенту",children:[
  n.jsxs("div",{className:"cs-section-heading",children:[
   n.jsx("h4",{children:"Расходы по клиенту"}),
   available&&n.jsx("strong",{className:"cs-section-amount",children:csMoney(entry.total)})
  ]}),
  available?n.jsxs(n.Fragment,{children:[
   n.jsx("dl",{className:"cs-expense-lines",children:clientSearchExpenseFields.map(([key,label])=>n.jsxs("div",{className:"cs-line",children:[
    n.jsx("dt",{children:label}),n.jsx("dd",{children:Number.isFinite(entry[key])?csMoney(entry[key]):"Выплат не найдено"})
   ]},key))}),
   entry.historicalTotal>0&&n.jsxs("p",{children:["Включая расходы по прежним сделкам · ",csMoney(entry.historicalTotal)]}),
   clientSearchDayNumber(asOfDate)!==null&&n.jsx("small",{children:"Данные на "+constructionDateText(asOfDate)})
  ]}):n.jsx("p",{children:"Подтверждённых расходов по клиенту пока нет в источниках."})
 ]});
}

function ClientSearchConcerns({items}){
 if(!items.length)return null;
 return n.jsxs("section",{className:"client-search-concerns","aria-label":"Актуальные претензии клиента",children:[
  n.jsx("h4",{children:"Актуальные претензии клиента"}),
  n.jsx("ol",{className:"cs-claims",children:items.map((item,index)=>n.jsxs("li",{className:"cs-claim",id:item.anchor,children:[
   n.jsxs("header",{className:"cs-section-heading",children:[
    n.jsx("strong",{children:item.title}),
    clientSearchDayNumber(item.date)!==null?n.jsx("time",{dateTime:item.date,children:constructionDateText(item.date)}):
     clientSearchDayNumber(item.sourceAsOf)!==null&&n.jsx("time",{dateTime:item.sourceAsOf,children:"Данные реестра на "+constructionDateText(item.sourceAsOf)})
   ]}),
   (item.projectLabel||item.unitLabel)&&n.jsx("small",{children:[item.projectLabel,item.unitLabel].filter(Boolean).join(" · ")}),
   item.status&&n.jsx("p",{className:"cs-claim-status",children:item.status}),
   item.summary&&n.jsx("p",{children:item.summary}),
   n.jsxs("div",{className:"cs-links",children:[
    clientSearchSourceLink(item.sourceUrl,item.sourceLabel||"Источник"),
    clientSearchSourceLink(item.replyUrl,"Ответ компании")
   ]})
  ]},item.anchor||index))})
 ]});
}

function clientSearchLatePayments(finance,today,model,entry){
 const todayNumber=clientSearchDayNumber(today);
 if(todayNumber===null)return [];
 if(finance)return financierMetricRows(finance,"overdue",today).flatMap(row=>{
  const due=clientSearchDayNumber(row.dueDate);
  return due!==null?[{key:"financier-"+row.sourceRow,date:row.dueDate,days:todayNumber-due,
   amount:row.amountUSD,label:row.article||"Платёж",unit:entry?.unitLabel||row.unitLabel||row.projectUnit}]:[];
 });
 if(model?.overdue==null)return [];
 return model.payments.filter(row=>row.days>0&&row.remaining>0).map(row=>({
  key:row.payment.id,date:row.due,days:row.days,amount:row.remaining,
  label:row.payment.data.name||"Платёж",unit:entry?.unitLabel
 }));
}

function clientSearchFinance(model,finance,today,entry,pendingNote=""){
 if(!model){
  if(!finance)return null;
  const cash=finance.cash.length?sourceOverdueTotal(finance.cash):null;
  return {cash,credits:null,financierCash:cash,paid:cash,
   remaining:finance.plan.length?sourceOverdueTotal(finance.plan):null,
   overdue:sourceOverdueTotal(financierMetricRows(finance,"overdue",today)),
   latePayments:clientSearchLatePayments(finance,today,null,entry),verifiedPlan:finance.plan.length>0};
 }
 if(!finance&&pendingNote)return {
  cash:null,credits:null,financierCash:null,paid:null,remaining:null,overdue:null,latePayments:[],verifiedPlan:false,pendingNote
 };
 const {totals}=model;
 const cash=finance?sourceOverdueTotal(finance.cash):totals.cash;
 const credits=Math.round((totals.credit+totals.resaleCovered)*100)/100;
 return {
  cash,credits,financierCash:finance?cash:null,
  paid:Math.round((cash+credits)*100)/100,
  remaining:finance?sourceOverdueTotal(finance.plan):totals.remaining,
  overdue:finance?sourceOverdueTotal(financierMetricRows(finance,"overdue",today)):model.overdue,
  latePayments:clientSearchLatePayments(finance,today,model,entry),
  verifiedPlan:Boolean(finance)
 };
}

function clientSearchSignedDocuments(documents){
 const valid=doc=>["signedContract","signedAddendum"].includes(doc?.role)&&doc.superseded!==true&&
  /^https:\/\/(?:drive|docs)\.google\.com\//.test(doc.url||"")&&clientSearchDayNumber(doc.date)!==null;
 return (Array.isArray(documents)?documents:[]).filter(valid).sort((a,b)=>b.date.localeCompare(a.date));
}

function clientSearchLatestTerms(documents,field){
 const signed=clientSearchSignedDocuments(documents);
 const principal=signed.find(doc=>doc.role==="signedContract");
 const document=signed.find(doc=>(!principal||doc.date>=principal.date)&&doc[field]?.terms?.trim());
 return document?{...document[field],sourceUrl:document.url}:null;
}

function clientSearchVerifiedConstruction(deal,terms,documents){
 const current=clientSearchLatestTerms(documents,"constructionTerms");
 if(current)return current;
 if(!deal||!terms||clientSearchDayNumber(terms.deadline)===null)return undefined;
 const fileId=terms.sourceUrl?.match(/^https:\/\/drive\.google\.com\/file\/d\/([\w-]+)/)?.[1];
 if(!fileId||!String(deal.data.contractDocument||"").includes("/file/d/"+fileId+"/"))return undefined;
 return [terms.deadline,constructionDateText(terms.deadline)].includes(deal.data.constructionDeadline)?terms:undefined;
}

function activeConstructionClaim(claim){
 return ["requested","disputed","open","pending"].includes(claim?.status);
}

function ClientSearchContractText({text,compact}){
 if(!text?.trim())return null;
 if(compact)return n.jsxs("details",{className:"cs-contract-details",children:[
  n.jsx("summary",{children:"Условия договора"}),
  n.jsx("p",{className:"cs-contract-text",children:text})
 ]});
 const sentences=text.trim().split(/(?<=[.!?])\s+(?=[А-ЯЁA-Z])|[,;]\s+(?=(?:свыше|более) \d+\s)/);
 if(sentences.length===1&&text.length<=150)return n.jsx("p",{className:"cs-contract-text",children:text});
 const preview=sentences.map(sentence=>{
  const label=sentence.replace(/^При просрочке (?=(?:свыше|более) \d)/i,"");
  return label[0].toUpperCase()+label.slice(1);
 });
 return n.jsxs("details",{className:"cs-contract-details cs-contract-preview",children:[
  n.jsxs("summary",{children:[
   n.jsx("span",{className:"cs-contract-excerpt",children:preview.map((sentence,index)=>n.jsx("span",{children:sentence},index))}),
   n.jsxs("span",{className:"cs-contract-more",children:[
    n.jsx("span",{children:"Все условия"}),n.jsx("span",{children:"Свернуть условия"})
   ]})
  ]}),
  n.jsx("p",{className:"cs-contract-text",children:text})
 ]});
}

function ClientSearchConstruction({entry,terms,figures,model,documents}){
 const deal=entry.deal;
 if(!deal)return null;
 const data=deal.data;
 const fallback=String(data.penaltyTerms||"").split(/(?:^|\n)\s*Неустойка девелопера за просрочку строительства:\s*/i)[1]?.trim();
 const fallbackTerms=data.contractDocument?fallback:"";
 const sourceDeadline=terms?.deadline||data.constructionDeadline;
 const deadline=sourceDeadline?constructionDateText(sourceDeadline):"";
 const grace=Number.isInteger(terms?.graceMonths)?russianCount(terms.graceMonths,"месяц","месяца","месяцев"):"";
 const rate=terms&&Number.isFinite(terms.ratePercent)&&terms.ratePercent>0?terms.ratePercent:null;
 const period=terms?.period==="year"?"в год":terms?.period==="month"?"в месяц":"";
 const rateBase={price:"от стоимости объекта",paid:"от внесённой суммы"}[terms?.base];
 const base=terms?.base==="price"?model?.totals.price:terms?.base==="paid"?figures?.paid:null;
 const indicative=terms?.showEstimate!==false&&rate!==null&&period&&Number.isFinite(base)&&base>0?Math.round(base*rate)/100:null;
 const claim=activeConstructionClaim(terms?.claim);
 const completion=terms?.completion;
 return n.jsxs("section",{className:"cs-penalty-party cs-construction","aria-label":"Для девелопера",children:[
  n.jsxs("div",{className:"cs-section-heading",children:[
   n.jsx("h6",{children:"Для девелопера"}),
   indicative!==null&&n.jsx("strong",{className:"cs-section-amount",children:csMoney(indicative)+" "+period})
  ]}),
  n.jsxs("dl",{className:"cs-construction-lines",children:[
   deadline&&n.jsxs("div",{className:"cs-line",children:[n.jsx("dt",{children:"Срок по договору"}),n.jsx("dd",{children:deadline})]}),
   grace&&n.jsxs("div",{className:"cs-line",children:[n.jsx("dt",{children:"Допустимая задержка"}),n.jsx("dd",{children:grace})]}),
   rate!==null&&n.jsxs("div",{className:"cs-line",children:[n.jsx("dt",{children:"Компенсация"}),n.jsx("dd",{children:[g(rate)+"%",period,rateBase].filter(Boolean).join(" ")})]})
  ]}),
  terms?.terms?n.jsx(ClientSearchContractText,{text:terms.terms,compact:rate!==null&&Boolean(period&&rateBase&&grace)}):fallbackTerms?n.jsxs("details",{children:[
   n.jsx("summary",{children:"Условия из карточки договора"}),n.jsx("p",{className:"cs-contract-text",children:fallbackTerms})
  ]}):n.jsx("p",{children:"Условия компенсации по договору пока не подтверждены."}),
  claim&&n.jsx("a",{className:"cs-link",href:"#claim-"+deal.id,onClick:event=>{
   event.preventDefault();
   document.getElementById("claim-"+deal.id)?.scrollIntoView({block:"center"});
  },children:"К претензии клиента ↑"}),
  completion&&n.jsxs("p",{children:[completion.status==="signed"?"Передача подтверждена · ":"Уведомление о готовности · ",constructionDateText(completion.date)," ",clientSearchSourceLink(completion.sourceUrl,"Документ")]}),
  n.jsxs("div",{className:"cs-links",children:[
   terms&&n.jsx(PortfolioVerification,{label:terms.clause?"Условия сверены · "+terms.clause:"Условия сверены",href:terms.sourceUrl}),
   !terms&&fallbackTerms&&clientSearchDealLink(deal,documents)
  ]})
 ]});
}

const contractReviewStatus={
 pledge:"Есть документы по залогу. Подписанный договор по этому юниту и покупателю пока не найден.",
 buyer:"Доступные документы оформлены на другую сторону. Нужен подписанный договор или документ о переходе прав.",
 transfer:"Подтверждён документ о передаче прав. Основной инвестиционный договор пока не найден.",
 number:"В документах используются старые номера юнитов. Нужно подтвердить соответствие по подписанному договору."
};

function ClientSearchPenaltyTerms({items,terms,documents,gaps}){
 const deals=[...new Map(items.filter(({entry})=>entry.deal&&["Действует","Завершена"].includes(entry.deal.data.status)).map(item=>[item.entry.deal.id,item])).values()];
 if(!deals.length)return null;
 return n.jsxs("section",{className:"client-search-penalties","aria-label":"Штрафы и компенсации по договорам",children:[
  n.jsx("h4",{children:"Штрафы и компенсации по договорам"}),
  ...deals.map(({entry,model,figures})=>{
   const deal=entry.deal,reviewed=documents?.[deal.id];
   const signed=portfolioDocumentUrls(deal.data.contractDocument).length>0;
   const verified=signed&&deal.data.penaltyThresholdVerified==="Да";
   const signedDocuments=clientSearchSignedDocuments(reviewed);
   const signedDocument=signedDocuments.find(document=>document.role==="signedContract");
   const linkedPaths=portfolioDocumentUrls(deal.data.contractDocument).map(url=>url.split(/[?#]/,1)[0]);
   const amendmentInContractField=signedDocuments.some(document=>document.role==="signedAddendum"&&
    linkedPaths.includes(document.url.split(/[?#]/,1)[0]));
   const signatureDate=signedDocument?.signedDate;
   const contractStatus=signedDocument?
    (clientSearchDayNumber(signatureDate)!==null?"Подписан "+constructionDateText(signatureDate):
     "Подписи проверены · дата подписания не указана"):
    amendmentInContractField?"Допсоглашение проверено · основной договор уточняется":
     signed?"Редакция договора уточняется":
      contractReviewStatus[gaps?.[deal.id]]||"Подписанный файл договора пока не привязан";
   const recorded=String(deal.data.penaltyTerms||"").split(/(?:^|\n)\s*Неустойка девелопера за просрочку строительства:\s*/i)[0].trim();
   const documentTerms=clientSearchLatestTerms(reviewed,"paymentTerms");
   const clientTerms=(verified||signedDocument)&&/(штраф|неустойк|пени|удержан|санкц|просроч|задерж)/i.test(recorded)?recorded:"";
   return n.jsxs("article",{className:"cs-penalty-deal",children:[
    n.jsxs("header",{className:"cs-section-heading",children:[
     n.jsxs("div",{className:"cs-penalty-identity",children:[n.jsx("h5",{children:entry.unitLabel}),n.jsx("small",{children:entry.projectLabel}),n.jsx("small",{children:contractStatus})]}),
     clientSearchDealLink(deal,reviewed)
    ]}),
    n.jsxs("div",{className:"cs-penalty-parties",children:[
     n.jsxs("section",{className:"cs-penalty-party","aria-label":"Для клиента",children:[
      n.jsx("h6",{children:"Для клиента"}),
      model&&((!documentTerms&&verified)||model.totals.penaltyAccrued>0)&&n.jsx(ClientSearchPenalty,{deal,model,verified:!documentTerms&&verified}),
      documentTerms?n.jsxs(n.Fragment,{children:[
       n.jsx(ClientSearchContractText,{text:documentTerms.terms}),
       n.jsx(PortfolioVerification,{label:documentTerms.clause?"Условия сверены · "+documentTerms.clause:"Условия сверены",href:documentTerms.sourceUrl})
      ]}):clientTerms&&n.jsx(ClientSearchContractText,{text:clientTerms,compact:verified&&Boolean(model)}),
      !documentTerms&&!clientTerms&&!verified&&(signed&&recorded?n.jsxs("details",{children:[
       n.jsx("summary",{children:"Условия из карточки · нужна сверка"}),n.jsx("p",{className:"cs-contract-text",children:recorded})
      ]}):n.jsx("p",{children:"Условия штрафов по договору пока не подтверждены."}))
     ]}),
     n.jsx(ClientSearchConstruction,{entry,terms:clientSearchVerifiedConstruction(deal,terms?.[deal.id],reviewed),figures,model,documents:reviewed})
    ]})
   ]},deal.id);
  })
 ]});
}

function ClientSearchOverdue({amount,items}){
 const sorted=[...items].sort((a,b)=>b.days-a.days||String(a.label).localeCompare(String(b.label),"ru"));
 const earliest=sorted[0];
 if(!earliest)return csMoney(amount);
 return n.jsxs("details",{className:"cs-overdue-details",children:[
  n.jsxs("summary",{children:[
   n.jsxs("span",{children:[n.jsx("strong",{children:csMoney(amount)}),n.jsx("small",{children:russianCount(earliest.days,"день","дня","дней")+" просрочки"})]}),
   n.jsx("span",{className:"cs-overdue-chevron","aria-hidden":true})
  ]}),
  n.jsx("ul",{"aria-label":"Просроченные платежи",children:sorted.map((item,index)=>n.jsxs("li",{className:"cs-line",children:[
   n.jsxs("span",{children:[
    n.jsx("strong",{children:item.label}),
    n.jsxs("small",{children:[item.unit?item.unit+" · ":"",constructionDateText(item.date)," · ",russianCount(item.days,"день","дня","дней"),index===0?" · самый ранний":""]})
   ]}),
   n.jsx("b",{children:csMoney(item.amount)})
  ]},item.key))})
 ]});
}

function ClientSearchMetrics({items,className=""}){
 return n.jsx("dl",{className:"cs-metrics "+className,children:items.map(([label,value,tone,details])=>n.jsxs("div",{className:tone,children:[
  n.jsx("dt",{children:label}),n.jsx("dd",{children:details?.length?n.jsx(ClientSearchOverdue,{amount:value,items:details}):csMoney(value)})
 ]},label))});
}

function ClientSearchReviewedAddenda({documents}){
 const addenda=clientSearchSignedDocuments(documents).filter(doc=>doc.role==="signedAddendum"&&doc.terms);
 if(!addenda.length)return null;
 return n.jsxs("section",{className:"cs-reviewed-addenda","aria-label":"Условия по подписанным допсоглашениям",children:[
  n.jsx("h5",{children:"Условия по подписанным допсоглашениям"}),
  ...addenda.map(doc=>n.jsxs("div",{children:[
   n.jsx("p",{children:doc.terms}),
   n.jsx(PortfolioVerification,{label:"Подписанное допсоглашение",date:doc.date,href:doc.url})
  ]},doc.url))
 ]});
}

function clientSearchReinvestment(entry,routes){
 if(!entry.sourceClient||unitDisplayStatus(entry.unit)!=="Резерв под перевложение"||!Array.isArray(routes))return null;
 const name=clientSearchExactName(entry.catalogName);
 if(!name)return null;
 const project=value=>clientSearchText(value).replace(/[()]/g,"").trim().replace(/\s+/g," ");
 const unit=value=>clientSearchNormalize(value).trim().replace(/^(?:villa|apartament)\s*(?:№\s*)?/,"");
 const destinations=routes.filter(route=>route.state==="pending"&&[route.client,route.clientKey].some(value=>clientSearchExactName(value)===name)&&
  project(route.toProject)===project(entry.catalogProject)&&unit(route.toUnit)===unit(entry.unit.data.name));
 return destinations.length===1?destinations[0]:null;
}

function ClientSearchUnitSummary({entry,model,ledger,finance,figures,terms,reinvestment,onOpen,reviewedDocuments}){
 const deal=entry.deal;
 const metrics=figures&&!figures.pendingNote?[
  ["Получено",figures.cash,"cs-paid"],["К оплате",figures.remaining],
  ...(figures.overdue>0?[["Просрочка по платежам",figures.overdue,"cs-late",figures.latePayments]]:[]),
  ...(figures.credits>0?[["Зачтено в оплату",figures.credits],["Оплачено с зачётами",figures.paid]]:[])
 ].filter(([,value])=>Number.isFinite(value)):[];
 const difference=figures?.verifiedPlan&&Number.isFinite(model?.totals.remaining)&&Math.abs(model.totals.remaining-figures.remaining)>=0.01;
 const hasLedger=finance?.cash?.length>0||finance?.plan?.length>0;
 const atHandover=finance?finance.plan.filter(row=>row.handoverAgreement):
  (model?.payments||[]).filter(row=>row.handoverAgreement&&row.remaining>0).map(row=>({...row,amountUSD:row.remaining}));
 const deadline=terms?.deadline||deal?.data.constructionDeadline;
 const documents=clientSearchDealLink(deal,reviewedDocuments);
 return n.jsxs("section",{className:"client-search-unit",id:"search-unit-"+entry.key,tabIndex:-1,children:[
  n.jsxs("header",{className:"cs-unit-heading",children:[
   n.jsxs("div",{children:[n.jsx("h4",{children:entry.unitLabel}),n.jsx("small",{children:entry.projectLabel}),
    entry.sourceClient&&n.jsx("small",{children:portfolioUnitStatusLabel(unitDisplayStatus(entry.unit))+" · по шахматке продаж"})]}),
   metrics.length>0&&n.jsx(ClientSearchMetrics,{items:metrics}),
   n.jsx("button",{type:"button",className:"cs-link cs-unit-open",onClick:()=>onOpen(entry.unit,deal),children:"Карточка юнита →"})
  ]}),
  entry.sourceClient&&n.jsx("p",{className:"cs-unit-deadline",children:"Действующий договор по этому юниту пока не привязан к клиенту."}),
  reinvestment?.fromProject&&n.jsxs("p",{className:"cs-note cs-unit-deadline",children:[
   "Перевложение из ",[reinvestment.fromProject,reinvestment.fromUnit].filter(Boolean).join(" · "),
   reinvestment.status&&" · "+reinvestment.status
  ]}),
  !model&&deal&&n.jsx("p",{className:"cs-unit-deadline",children:"Статус сделки · "+deal.data.status}),
  model||hasLedger?n.jsxs(n.Fragment,{children:[
   atHandover.length>0&&n.jsx("p",{className:"cs-credit-note",children:handoverAgreementLabel(atHandover[0].handoverAgreement)+" · "+csMoney(sourceOverdueTotal(atHandover))+" · устная договорённость"}),
   difference&&n.jsx("p",{className:"cs-difference",children:"По договору к оплате "+csMoney(model.totals.remaining)+" · в сводке остаток по текущему плану."}),
   figures?.pendingNote&&n.jsx("p",{className:"cs-difference",children:figures.pendingNote})
  ]}):n.jsx("p",{children:entry.agreement?"Суммы в общем договоре ниже.":"График и поступления уточняются."}),
  n.jsxs("div",{className:"cs-unit-details",children:[
   (model?.payments.length>0||hasLedger)&&n.jsx(ClientSearchPayments,{model,finance,ledger}),
   (documents||deadline||finance)&&n.jsxs("details",{className:"cs-unit-documents",children:[
    n.jsx("summary",{children:"Договор и сроки"}),
    documents,
    deadline&&n.jsx("small",{children:"Срок строительства · "+constructionDateText(deadline)}),
    finance&&n.jsx(FinancierVerification,{ledger,label:"Оплаты и план сверены"}),
    n.jsx(ClientSearchReviewedAddenda,{documents:reviewedDocuments})
   ]})
  ]})
 ]});
}

function ClientSearchGroup({rows,entries,matches,sourceDates,today,renderTile,onOpen,tokens,single}){
 const first=entries[0];
 const [expanded,setExpanded]=C.useState(true);
 const visible=single||expanded;
 const ledger=C.useMemo(()=>financierLedger(rows),[rows]);
 const source=C.useMemo(()=>sourceFinanceSummaryRecord(rows)?.data,[rows]);
 const expenseSource=source?.clientExpenses?.schemaVersion===1?source.clientExpenses:null;
 const terms=source?.constructionCompensation?.schemaVersion===1?source.constructionCompensation.byDeal:null;
 const reviewedDocs=source?.verifiedDealDocuments?.schemaVersion===1?source.verifiedDealDocuments.byDeal:null;
 const expenses=expenseSource?.byClient?.[first.clientId];
 const items=C.useMemo(()=>first.profileKey&&visible?entries.map(entry=>{
  const model=clientSearchUnitModel(rows,entry,sourceDates,today);
  const finance=entry.agreement||!entry.clientId?null:financierRowsFor(ledger,entry.unit,entry.deal,entry.clientId,entry.sourceClient);
  const pendingNote=paymentVerificationNote(reviewedDocs?.[entry.deal?.id]);
  return {entry,model,finance,figures:clientSearchFinance(model,finance,today,entry,pendingNote)};
 }):[],[entries,visible,first.profileKey,ledger,rows,sourceDates,today,reviewedDocs]);
 const current=items.filter(({entry,model})=>entry.unit&&(model||entry.agreement||!entry.deal||["Действует","Завершена"].includes(entry.deal.data.status)));
 const past=items.filter(item=>item.entry.unit&&!current.includes(item));
 const constructionClaims=entries.flatMap(entry=>{
  const claim=clientSearchVerifiedConstruction(entry.deal,terms?.[entry.deal?.id])?.claim;
  return activeConstructionClaim(claim)?[{...claim,dealId:entry.deal.id,anchor:"claim-"+entry.deal.id,
   title:"Компенсация за задержку строительства",projectLabel:entry.projectLabel,unitLabel:entry.unitLabel,
   status:claim.status==="disputed"?"Претензия оспаривается":"Клиент запросил компенсацию",
   sourceLabel:"Претензия"}]:[];
 });
 const verifiedConcerns=((source?.clientConcerns?.schemaVersion===1?source.clientConcerns.byClient?.[first.clientId]:null)||[]).filter(concern=>concern.reviewState==="open");
 const concerns=[...constructionClaims,...verifiedConcerns.map(concern=>{
  const matchingEntry=entries.find(entry=>entry.deal?.id===concern.dealId);
  return {...concern,projectLabel:matchingEntry?.projectLabel||concern.projectLabel,unitLabel:matchingEntry?.unitLabel||concern.unitLabel};
 })].sort((a,b)=>String(b.date||"").localeCompare(String(a.date||"")));
 const tileMatches=matches.filter(match=>match.unit);
 const agreements=[...new Set(current.map(({entry})=>entry.agreement).filter(Boolean))];
 const commonDeals=agreements.map(agreement=>{
  const data=agreement.data;
  const contractCash=data.actualCash,credits=data.actualCredit;
  const finance=ledger?.agreements.get(agreement.id);
  const cash=finance?sourceOverdueTotal(finance.cash):contractCash;
  return {cash,credits,financierCash:finance?cash:null,
   paid:Number.isFinite(contractCash)&&Number.isFinite(credits)?contractCash+credits:null,
   remaining:finance?sourceOverdueTotal(finance.plan):data.remaining,
   overdue:finance?sourceOverdueTotal(financierMetricRows(finance,"overdue",today)):null,
   latePayments:clientSearchLatePayments(finance,today)};
 });
 const totals=[...current.map(item=>item.figures).filter(Boolean),...commonDeals];
 const sum=field=>{
  const known=totals.filter(amount=>Number.isFinite(amount[field]));
  return known.length?known.reduce((total,amount)=>total+Math.round(amount[field]*100),0)/100:null;
 };
 const paid=sum("paid"),cash=sum("cash"),financierCash=sum("financierCash"),remaining=sum("remaining"),overdue=sum("overdue"),credits=sum("credits");
 const unverifiedCash=totals.filter(item=>!Number.isFinite(item.financierCash)&&Number.isFinite(item.cash)).reduce((total,amount)=>total+Math.round(amount.cash*100),0)/100;
 const latePayments=[...new Map(totals.flatMap(item=>item.latePayments).map(item=>[item.key,item])).values()];
 const partial=current.some(item=>!item.figures&&!item.entry.agreement)||totals.some(item=>!Number.isFinite(item.paid)||!Number.isFinite(item.remaining));
 const totalItems=[
  ["Получено",financierCash??cash,"cs-paid"],["Осталось оплатить",remaining],
  ...(overdue>0?[["Просрочка по платежам",overdue,"cs-late",latePayments]]:[]),
  ...(credits>0?[[agreements.length?"Оплачено по договору с зачётами":"Оплачено с зачётами",paid]]:[])
 ];
 const hasTotals=totalItems.some(([,value])=>Number.isFinite(value));
 const unitSummary=({entry,model,finance,figures})=>n.jsx(ClientSearchUnitSummary,{
  entry,model,ledger,finance,figures,terms:clientSearchVerifiedConstruction(entry.deal,terms?.[entry.deal?.id],reviewedDocs?.[entry.deal?.id]),
  reviewedDocuments:reviewedDocs?.[entry.deal?.id],reinvestment:clientSearchReinvestment(entry,source?.reinvestmentRegister?.entries),onOpen
 },entry.key);
 const tiles=tileMatches.length>0&&n.jsx("ul",{className:"client-unit-search-results","aria-label":"Найденные юниты",children:tileMatches.map(match=>
   n.jsx("li",{children:renderTile(match.unit,{
    context:match.projectLabel,description:[livingAreaDisplay(match.unit),Number(match.unit.data.bedrooms)>0?match.unit.data.bedrooms+" сп.":""].filter(Boolean).join(" · "),personLabel:match.sourceClient?"Клиент по шахматке":"Клиент",personName:match.coBuyers&&!clientSearchMatches(match.primaryText,clientNameSearchKey(match.clientName),tokens)?match.coBuyers:match.clientName,
    onOpen:()=>onOpen(match.unit,match.deal)
   })},match.key))});
 if(!first.profileKey)return tiles;
 const headingId="search-client-"+first.profileKey;
 const summaryId=headingId+"-summary";
 return n.jsxs("div",{className:"cs-client-result",children:[tiles,
 n.jsxs("section",{className:"client-search-group has-client","aria-labelledby":headingId,children:[
  n.jsxs("div",{className:"cs-client-overview",children:[
   n.jsxs("header",{className:"cs-client-heading",children:[
    n.jsx("span",{className:"cs-client-caption",children:"Сводка по клиенту"}),
    n.jsx("h3",{id:headingId,children:first.clientName}),
    n.jsx("small",{children:russianCount(new Set(entries.flatMap(entry=>entry.unit?[entry.unit.id]:[])).size,"юнит","юнита","юнитов")+(first.manager?" · "+first.manager:"")}),
    !single&&n.jsx("button",{type:"button",className:"cs-link cs-client-toggle","aria-expanded":visible,"aria-controls":summaryId,
     onClick:()=>setExpanded(!expanded),children:visible?"Свернуть сводку":"Показать сводку"})
   ]}),
   visible&&hasTotals&&n.jsx(ClientSearchMetrics,{items:totalItems.filter(([,value])=>Number.isFinite(value)),className:"cs-total"})
  ]}),
  n.jsxs("div",{id:summaryId,className:"client-search-summary",hidden:!visible,children:visible?[
   credits>0&&n.jsx("p",{className:"cs-credit-note",children:"В оплату зачтено · "+csMoney(credits)}),
   financierCash!==null&&unverifiedCash>0&&n.jsx("p",{className:"cs-credit-note",children:"По подтверждениям в карточках сделок требуется сверить дополнительно "+csMoney(unverifiedCash)+"."}),
   partial&&totals.some(item=>Number.isFinite(item.paid)||Number.isFinite(item.remaining))&&n.jsx("p",{children:"В итог вошли только сделки с подтверждёнными суммами."}),
   !entries.some(entry=>entry.unit)&&n.jsx("p",{children:"В базе пока нет связанных с клиентом юнитов."}),
   current.map(unitSummary),
   agreements.map(agreement=>n.jsxs("details",{className:"cs-collective-agreement",open:true,children:[n.jsx("summary",{children:"Расчёты по общему договору"}),n.jsx(WholeHotelAgreementPanel,{agreement,rows,searchPreview:true})]},agreement.id)),
   past.length>0&&n.jsxs("details",{className:"cs-history",open:current.length===0,children:[n.jsx("summary",{children:"История сделок · "+past.length}),past.map(unitSummary)]}),
   n.jsx(ClientSearchExpenses,{entry:expenses,asOfDate:expenseSource?.asOfDate}),
   n.jsx(ClientSearchPenaltyTerms,{items:current,terms,documents:reviewedDocs,
    gaps:source?.contractReviewGaps?.schemaVersion===1?source.contractReviewGaps.byDeal:null}),
   n.jsx(ClientSearchConcerns,{items:concerns})
  ]:null})
 ]})]});
}

function ClientSearchPenalty({deal,model,verified}){
 const d=deal.data,totals=model.totals;
 const terms=String(d.penaltyTerms||"").split(/(?:^|\n)\s*Неустойка девелопера за просрочку строительства:/i)[0].replace(/\s+/g," ").toLowerCase();
 const number=value=>value!==""&&value!=null&&Number.isFinite(Number(value))?Number(value):null;
 const lines=[];
 function line(label,value,key=label){
  lines.push(n.jsxs("div",{children:[n.jsx("span",{children:label}),n.jsx("strong",{children:value})]},key));
 }
 const tiers=[];
 for(const slot of verified?[30,60,100]:[]){
  const percent=number(d["penalty"+slot+"Percent"]);
  if(percent===null||percent<=0)continue;
  const days=number(d["penalty"+slot+"Days"])??slot;
  const explicit=d["penalty"+slot+"Boundary"];
  const strictEvidence=new RegExp("(?:более(?: чем)?|свыше|превысила?)\\s+"+days+"(?=\\D|$)").test(terms);
  const boundary=explicit==="От"||explicit==="Свыше"?explicit:strictEvidence?"Свыше":null;
  tiers.push({slot,days,percent,boundary,base:d["penalty"+slot+"Base"]});
 }
 function eligible(days,tier){return Number.isFinite(days)&&tier.boundary&&(tier.boundary==="От"?days>=tier.days:days>tier.days)}
 function threshold(tier){return (tier.boundary||"Порог")+" "+tier.days+" дней"}
 const overdueTiers=tiers.filter(t=>t.slot!==100);
 for(const t of overdueTiers){
  const base=t.base==="Стоимость объекта"?" от цены объекта":t.base==="Просроченная сумма"?" от просроченного платежа":" · база уточняется";
  line(threshold(t),t.percent+"%"+base+(d.penaltyAccrualPeriod==="В день"?" в день":d.penaltyAccrualPeriod==="В месяц"?" в месяц":""),t.slot);
 }
 const outstanding=model.payments.filter(p=>p.remaining>0);
 const overdue=outstanding.filter(p=>p.days>0);
 const active=overdueTiers.filter(t=>overdue.some(p=>eligible(p.days,t)));
 const mode=d.penaltyTierMode;
 const bases=new Set(active.map(t=>t.base));
 let estimate=null;
 if(overdue.length&&active.length&&model.overdue!=null&&!model.uncertainDates&&
    overdueTiers.every(t=>t.boundary)&&bases.size===1&&
    d.penaltyAccrualPeriod==="Разово"&&
    (active.length===1||mode==="Заменяет"||mode==="Суммируется")&&
    overdue.reduce((sum,p)=>sum+Math.round(p.remaining*100),0)<=Math.round(totals.remaining*100)){
  const calc=(amount,reached)=>{
   const rates=mode==="Заменяет"?[...reached].sort((a,b)=>b.days-a.days).slice(0,1):reached;
   return rates.reduce((sum,t)=>sum+Math.round(amount*t.percent),0);
  };
  if(active[0].base==="Стоимость объекта"&&totals.price>0)estimate=calc(totals.price,active)/100;
  if(active[0].base==="Просроченная сумма")estimate=overdue.reduce((sum,p)=>sum+calc(p.remaining,active.filter(t=>eligible(p.days,t))),0)/100;
 }
 if(estimate!=null)line("Расчётная сумма по договору",csMoney(estimate));
 if(totals.penaltyAccrued>0){
  line("Начислено",csMoney(totals.penaltyAccrued));
  if(totals.penaltyCash>0)line("Уплачено клиентом",csMoney(totals.penaltyCash));
  if(totals.penaltyRemaining>0)line("Остаток штрафа",csMoney(totals.penaltyRemaining));
 }
 const buyback=tiers.find(t=>t.slot===100);
 if(buyback&&/расторг|расторжен/.test(terms)&&/компенсац|удержан/.test(terms)&&/покупной цены|стоимости объекта/.test(terms)){
  const reached=outstanding.some(p=>eligible(p.days,buyback));
  const title="При расторжении · "+threshold(buyback).toLowerCase();
  const explanation=buyback.percent+"% от цены объекта";
  line(title,explanation+(reached&&totals.price>0?" · "+csMoney(Math.round(totals.price*buyback.percent)/100):""));
 }
 if(!lines.length)return null;
 return n.jsx("div",{className:"client-search-terms",children:lines});
}

function clientSearchNormalize(value){
 return clientSearchText(value).replace(/\b([a-z])[\s-]+(\d{2,4})\b/g,"$1$2");
}

function clientSearchPartyNames(client){
 const {name,fullName,firstName,lastName}=client.data;
 return [name,fullName,[firstName,lastName].filter(Boolean).join(" ")].map(value=>String(value||"").trim()).filter(Boolean);
}

function clientSearchCatalogName(unit){
 const status=unitDisplayStatus(unit);
 if(!["Продан","Перепродажа","Бронь","Предварительная бронь","Резерв под перевложение","Резерв"].includes(status))return "";
 const value=String(unit.data.clientNameSource||"").trim();
 return /\p{L}{2}/u.test(value)&&!/^(?:не указан[оаы]?|нет данных|покупатель|клиент|unknown|not specified|n\/a|tbd)$/i.test(value)?value:"";
}

function clientSearchEntries(rows){
  const normalize=clientSearchNormalize;
  const byId=new Map(rows.map(record=>[record.id,record]));
  const clients=rows.filter(record=>record.kind==="client");
  const clientsByName=new Map();
  for(const client of clients){
   for(const name of clientSearchPartyNames(client)){
    const key=clientSearchExactName(name);
    if(!key)continue;
    if(!clientsByName.has(key))clientsByName.set(key,client);
    else if(clientsByName.get(key)?.id!==client.id)clientsByName.set(key,null);
   }
  }
  const rank=status=>["Действует","Завершена"].includes(status)?0:status==="Черновик"?2:1;
  const result=new Map();
  const currentByUnit=new Map();
  const deals=rows.filter(record=>record.kind==="deal").sort((left,right)=>
   rank(left.data.status)-rank(right.data.status)||
   String(right.data.signatureDate||"").localeCompare(String(left.data.signatureDate||"")));
  function add(client,unit,deal,coBuyers="",agreement=null){
   if(client?.kind!=="client"||unit?.kind!=="unit"||!unit.data.name)return;
   const block=byId.get(unit.data.block);
   const project=byId.get(unit.data.project||block?.data.project);
   if(project?.kind!=="project")return;
   const key=client.id+"-"+unit.id;
   if(result.has(key))return;
   const names=clientSearchPartyNames(client);
   const clientName=names[0];
   if(!clientName)return;
   const unitLabel=projectFinanceUnitLabel(unit);
   const projectLabel=[portfolioProjectDisplayName(project),block?.data.name].filter(Boolean).join(" · ");
   const nameText=normalize([...names,coBuyers].join(" "));
   const primaryText=normalize([...names,projectLabel,unitLabel].join(" "));
   result.set(key,{key,clientId:client.id,profileKey:client.id,agreement,deal,unit,clientName,projectLabel,unitLabel,primaryText,coBuyers,nameText,nameKey:clientNameSearchKey(nameText),manager:deal?.data.accountManager||client.data.manager,
    text:[primaryText,normalize(coBuyers)].join(" ")});
   if(agreement||rank(deal?.data.status)===0){
    if(!currentByUnit.has(unit.id))currentByUnit.set(unit.id,new Set());
    currentByUnit.get(unit.id).add(client.id);
   }
  }
  for(const deal of deals){
   const unit=byId.get(deal.data.unit);
   const coBuyer=byId.get(deal.data.coBuyer);
   add(byId.get(deal.data.client),unit,deal,coBuyer?.kind==="client"?"":String(deal.data.coBuyerNames||"").trim());
   if(coBuyer?.id!==deal.data.client)add(coBuyer,unit,deal);
  }
  for(const agreement of wholeHotelAgreementRows(rows)){
   const client=byId.get(agreement.data.client);
   for(const allocation of agreement.data.allocations){
    const unit=byId.get(allocation.unit);
    if(wholeHotelUnitAgreement(rows,unit)?.agreement.id===agreement.id)add(client,unit,null,"",agreement);
   }
  }
  const linked=new Set([...result.values()].map(entry=>entry.unit?.id));
  for(const unit of rows){
   if(unit.kind!=="unit"||!unit.data.name||unit.data.catalogExcluded==="Да"||unit.data.inventoryStatus==="Не существует")continue;
   const block=byId.get(unit.data.block),project=byId.get(unit.data.project||block?.data.project);
   if(project?.kind!=="project"||project.data.catalogExcluded==="Да"||project.data.recordType==="Исторический")continue;
   const projectLabel=[portfolioProjectDisplayName(project),block?.data.name].filter(Boolean).join(" · ");
   const unitLabel=projectFinanceUnitLabel(unit);
   const catalogName=clientSearchCatalogName(unit);
   const client=clientsByName.get(clientSearchExactName(catalogName));
   const current=currentByUnit.get(unit.id);
   const booking=["Бронь","Предварительная бронь","Резерв под перевложение"].includes(unitDisplayStatus(unit));
   if(catalogName&&(!current||booking)&&!current?.has(client?.id)){
    const names=client?clientSearchPartyNames(client):[catalogName];
    const clientName=names[0];
    const nameText=normalize([...names,catalogName].join(" "));
    const primaryText=normalize([nameText,projectLabel,unitLabel].join(" "));
    const key="catalog-"+unit.id;
    result.set(key,{key,profileKey:client?.id||key,clientId:client?.id||null,unit,projectLabel,unitLabel,clientName,catalogName,catalogProject:portfolioProjectDisplayName(project),
     nameText,nameKey:clientNameSearchKey(nameText),primaryText,text:primaryText,manager:client?.data.manager,sourceClient:true});
   }else if(!linked.has(unit.id)){
    const text=normalize([projectLabel,unitLabel].join(" "));
    result.set(unit.id,{key:unit.id,profileKey:null,unit,projectLabel,unitLabel,clientName:"",primaryText:text,text});
   }
  }
  const presentClients=new Set([...result.values()].map(entry=>entry.clientId));
  for(const client of clients){
   if(presentClients.has(client.id))continue;
   const names=clientSearchPartyNames(client);
   const clientName=names[0];
   if(!clientName)continue;
   const nameText=normalize(names.join(" "));
   result.set(client.id,{key:client.id,profileKey:client.id,clientId:client.id,clientName,manager:client.data.manager,
    nameText,nameKey:clientNameSearchKey(nameText),primaryText:nameText,text:nameText,projectLabel:"",unitLabel:""});
  }
  return [...result.values()].sort((left,right)=>
   left.clientName.localeCompare(right.clientName,"ru")||
   left.projectLabel.localeCompare(right.projectLabel,"ru")||
   left.unitLabel.localeCompare(right.unitLabel,"ru",{numeric:true}));
}

function ClientUnitSearch({rows,query,onQuery,onOpen,renderTile,focusInput}){
 const results=C.useRef(null);
 const today=usePortfolioBaliDate();
 const sourceDates=C.useMemo(()=>clientSearchSourceDates(rows),[rows]);
 const entries=C.useMemo(()=>clientSearchEntries(rows),[rows]);
 const active=query.trim().length>=2;
 const tokens=clientSearchNormalize(query).trim().split(/[\s,;]+/).filter(Boolean);
 const matches=active?entries.filter(entry=>clientSearchMatches(entry.text,entry.nameKey,tokens)):[];
 const groups=new Map();
 for(const entry of matches){
  if(!groups.has(entry.profileKey))groups.set(entry.profileKey,{matches:[],entries:[]});
  groups.get(entry.profileKey).matches.push(entry);
 }
 for(const entry of entries)if(entry.profileKey)groups.get(entry.profileKey)?.entries.push(entry);
 for(const group of groups.values()){
  if(group.matches.some(entry=>entry.nameText&&clientSearchMatches(entry.nameText,entry.nameKey,tokens))){
   const currentEntries=group.entries.filter(entry=>!entry.deal||["Действует","Завершена"].includes(entry.deal.data.status));
   if(currentEntries.length)group.matches=currentEntries;
  }
  group.matches=[...new Map(group.matches.map(entry=>[entry.unit?.id||entry.key,entry])).values()];
 }
 const visibleCount=[...groups.values()].reduce((sum,group)=>sum+group.matches.filter(entry=>entry.unit).length,0);
 if(groups.has(null))groups.get(null).entries=groups.get(null).matches;
 const singleClient=groups.size===1&&!groups.has(null);
 return n.jsxs("section",{className:"client-unit-search","aria-label":"Поиск клиентов и юнитов",children:[
  n.jsx("label",{className:"client-unit-search-label",htmlFor:"portfolio-client-search",children:"Поиск клиента или юнита"}),
  n.jsxs("form",{className:"client-unit-search-form",role:"search","aria-label":"Поиск по клиенту или юниту",
   onSubmit:event=>{
    event.preventDefault();
    if(active)results.current?.focus({preventScroll:true});
    else event.currentTarget.querySelector("input")?.focus();
   },children:[
   n.jsxs("div",{className:"search client-unit-search-input",children:[
    n.jsx(ef.A,{size:18}),
    n.jsx(q,{id:"portfolio-client-search",type:"search",autoFocus:focusInput,value:query,onChange:event=>onQuery(event.target.value),
     placeholder:"Имя или фамилия клиента, проект или юнит",
     "aria-label":"Имя или фамилия клиента, проект или юнит",
     onKeyDown:event=>{if(event.key==="Escape"&&query){event.stopPropagation();onQuery("")}}})
   ]}),
   n.jsx(F,{type:"submit",className:"client-unit-search-submit",children:"Найти"})
  ]}),
  active&&n.jsxs("div",{className:"client-unit-search-output",ref:results,tabIndex:-1,role:"region","aria-label":"Результаты поиска",children:[
   n.jsx("p",{role:"status",className:singleClient?"sr-only":"cs-search-status",children:matches.length
    ?(visibleCount?russianCount(visibleCount,"карточка","карточки","карточек"):russianCount(groups.size,"клиент","клиента","клиентов"))
    :"Подходящие карточки клиентов не найдены."}),
   [...groups].map(([id,group])=>n.jsx(ClientSearchGroup,{...group,rows,sourceDates,today,tokens,renderTile,onOpen,single:groups.size===1},id||"units-without-client"))

  ]})
 ]});
}

function MelastiExcludedInventory({project,rows,refresh,unavailable}){
  const [busy,setBusy]=C.useState("");
  const [error,setError]=C.useState("");
  const excluded=projectSiteplanGeometry[project.id].units
    .filter(shape=>shape.active===false)
    .flatMap(shape=>{
      const unit=rows.find(row=>row.id===shape.id&&row.kind==="unit"&&row.data.inventoryStatus==="Не существует");
      return unit?[{unit,number:shape.sourceNumber}]:[];
    });
  if(!excluded.length)return null;
  async function includeUnit(unit){
    setBusy(unit.id);
    setError("");
    try{
      const data={...unit.data,inventoryStatus:"В учёте"};
      const note="Решение 16.11.2026: включить виллу в состав Melasti Dream и показывать её на мастер-плане. Статус продажи без изменений.";
      data.notes=[data.notes,note].filter(Boolean).join("\n\n");
      const response=await (0,H.St)("/api/workspace",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({kind:"unit",id:unit.id,version:unit.version,data})
      });
      const result=await response.json();
      if(!response.ok)throw Error(result.error||"Не удалось включить виллу в учёт.");
      if(!await refresh())setError("Запись сохранена. Обновите данные, чтобы проверить мастер-план.");
    }catch(e){
      setError(e instanceof Error?e.message:"Не удалось включить виллу в учёт.");
    }finally{
      setBusy("");
    }
  }
  return n.jsxs("details",{className:"muted-note",children:[
    n.jsx("summary",{children:"Виллы вне учёта"}),
    n.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap",paddingTop:8},children:
      excluded.map(({unit,number})=>n.jsx(F,{
        variant:"outline",size:"sm",disabled:unavailable||!!busy,
        onClick:()=>void includeUnit(unit),
        children:busy===unit.id?"Сохранение…":"Включить виллу №"+number+" в учёт"
      },unit.id))
    }),
    error&&n.jsx("p",{role:"alert",children:error})
  ]});
}
const uVillasPlanRows=[
 {blockId:"d3f2b1da-f135-4939-a4ee-9a582b533a89",label:"U Villas 2",sourceId:"1wiYvrTLTQghxB6PeFoIv9E-Ujtw5M0_C"},
 {blockId:"51ec744a-5e0b-4747-966e-1f27fef7006d",label:"U Villas 1",sourceId:"1x-vj2is4LxPgv1u_iCQLaEiUZhBCKjyC"}
];
function unitDisplayStatus(unit){
 const {status,sourceClientStatus}=unit.data;
 return status==="Резерв"&&sourceClientStatus==="Предварительная бронь"?sourceClientStatus:status;
}
function portfolioUnitStatusLabel(status){
 return ({Свободен:"Свободна",Бронь:"Бронь оплачена",Продан:"Продана",Перепродажа:"На перепродаже"})[String(status)]||aI(status);
}
function unitBookingClientName(unit){
 const status=unitDisplayStatus(unit);
 if(status!=="Предварительная бронь"&&status!=="Резерв под перевложение")return "";
 return String(unit.data.clientNameSource||"").trim();
}
function UVillasUnifiedSiteplan({project,units,onSelect,statusClass,statusLabel,legacy}){
 const sourcePlans=projectMasterplanSources[project.id].plans;
 return n.jsxs(ai,{defaultValue:"legacy",children:[
  n.jsxs(ar,{children:[
   n.jsx(ad,{value:"legacy",children:"Шахматка и список"}),
   n.jsx(ad,{value:"masterplan",children:"Мастер-план"})
  ]}),
  n.jsx(ac,{value:"legacy",children:legacy}),
  n.jsx(ac,{value:"masterplan",children:n.jsxs("section",{
   className:"u-villas-unified-plan","aria-label":"Общий обзор U Villas",
   children:[
    ...uVillasPlanRows.map(({blockId,label,sourceId})=>{
     const villas=units.filter(unit=>unit.data.block===blockId).sort((a,b)=>
      a.data.name.localeCompare(b.data.name,"ru",{numeric:true})
     );
     const source=sourcePlans.find(plan=>plan.id===sourceId);
     return n.jsxs("div",{className:"u-villas-unified-phase",children:[
      n.jsxs("div",{className:"u-villas-unified-phase-label",children:[
       n.jsx("h3",{children:label}),
       source&&n.jsx("a",{
        href:source.url,target:"_blank",rel:"noopener noreferrer",
        "aria-label":"Чертёж "+label+" (PDF)",children:"Чертёж PDF ↗"
       })
      ]}),
      n.jsx("div",{className:"u-villas-unified-row",role:"group","aria-label":label,children:
       villas.map(unit=>{
        const status=statusLabel(unitDisplayStatus(unit));
        const palette=projectSiteplanPalette[statusClass(unitDisplayStatus(unit))]||projectSiteplanPalette.unknown;
        const number=unit.data.name.replace(/^(?:Вилла|Villa)\s*(?:№\s*)?/i,"");
        return n.jsx("button",{
         className:"u-villas-unified-villa",type:"button",
         style:{"--villa-fill":palette.fill,"--villa-stroke":palette.stroke},
         "aria-label":label+" · "+unitCardHeading(unit)+" · "+status,title:status,
         onClick:()=>onSelect(unit),
         children:number
        },unit.id);
       })
      })
     ]},blockId);
    }),
    n.jsx("p",{className:"u-villas-unified-caption",children:"Схема для просмотра вилл. Контуры и размеры указаны в отдельных чертежах очередей."})
   ]
  })})
 ]});
}

function renderProjectSiteplan(project,units,onSelect,statusClass,statusLabel,renderCard,renderList,legacy,scaleControl){
 if(project.id==="b6f0b021-e5b0-40c3-9b90-7b21c6b915d6")return n.jsx(UVillasUnifiedSiteplan,{project,units,onSelect,statusClass,statusLabel,legacy});
 return projectSiteplanGeometry[project.id]?.units?.length||projectSiteplanGeometry[project.id]?.groups?.some(g=>g.units?.length)?n.jsx(ProjectSiteplan,{project,units,onSelect,statusClass,statusLabel,legacy,renderCard,renderList,scaleControl}):projectMasterplanSources[project.id]?n.jsx(ProjectMasterplanSourceTabs,{project,legacy,sources:projectMasterplanSources[project.id]}):legacy}
function aP({project:e,rows:a,query:t,onSelect:s,onAdd:i,reviewActor,onReviewSaved}){let[l,r]=(0,C.useState)(""),[d,c]=(0,C.useState)(0),[o,u]=(0,C.useState)(!1),m=a.filter(a=>"historicalUnit"===a.kind&&a.data.project===e.id),h=m.filter(a=>(!l||a.data.status===l)&&(!t||[e.data.name,a.data.name,a.data.clientNames,a.data.destinationText].join(" ").toLowerCase().includes(t.toLowerCase()))).sort((e,a)=>String(e.data.name).localeCompare(String(a.data.name),"ru",{numeric:!0})),p=Math.max(1,Math.ceil(h.length/40)),x=Math.min(d,p-1);return(0,n.jsxs)("section",{className:"panel project-panel historical-inactive-project",children:[(0,n.jsxs)("div",{className:"panel-heading",children:[(0,n.jsxs)("div",{className:"historical-heading-content",children:[(0,n.jsxs)("button",{className:"historical-heading","aria-expanded":o,"aria-controls":"history-"+e.id,onClick:()=>u(!o),children:[(0,n.jsx)("span",{"aria-hidden":"true",children:o?"⌄":"›"}),(0,n.jsxs)("div",{children:[(0,n.jsx)("h2",{children:e.data.name}),(0,n.jsxs)("p",{children:[m.length," исторических юнитов \xb7 не входят в общий учёт"]})]})]}),String(e.data.location||"").trim()&&(0,n.jsx)("p",{className:"historical-location",style:{margin:"0 0 0 26px",fontSize:14},children:projectLocationLink(e)}),n.jsx(RecordManualReviewButton,{project:e,rows:a,onSaved:onReviewSaved})]}),(0,n.jsx)("span",{className:"badge historical-inactive-badge",title:"Проект не будет строиться. Клиенты, договоры и история оплат сохранены.",children:"Неактивен"})]}),(0,n.jsx)("div",{className:"historical-groups",role:"group","aria-label":"Группы исторических юнитов",children:["","Ожидает переноса","Перенесён","Частичный перенос","Закрыт возвратом","Требует сверки"].map(e=>(0,n.jsxs)("button",{type:"button","aria-pressed":l===e,className:"historical-group"+(l===e?" selected":""),onClick:()=>{r(e),c(0),u(!0)},children:[(0,n.jsx)("span",{children:e||"Все"}),(0,n.jsx)("strong",{children:e?m.filter(a=>a.data.status===e).length:m.length})]},e))}),(0,n.jsx)("div",{id:"history-"+e.id,hidden:!o,children:(0,n.jsxs)("div",{className:"block-body",children:[(0,n.jsx)("p",{className:"muted-note",children:"Проект не будет строиться. Здесь сохранены прежние клиенты и история переносов. Новые юниты учитываются только в проектах назначения. Оплаты и договоры повторно не создаются."}),(0,n.jsxs)("div",{className:"toolbar",children:[(0,n.jsx)(F,{variant:"outline",onClick:i,children:"Добавить исторический юнит"}),(0,n.jsx)(F,{variant:"ghost",onClick:()=>s(e),children:"Проект"})]}),(0,n.jsxs)(e2,{children:[(0,n.jsx)(e5,{children:(0,n.jsxs)(e4,{children:[(0,n.jsx)(e6,{children:"Старый юнит"}),(0,n.jsx)(e6,{children:"Клиент / история"}),(0,n.jsx)(e6,{children:"Перенос"}),(0,n.jsx)(e6,{children:"Новый проект / юнит"})]})}),(0,n.jsx)(e3,{children:h.slice(40*x,(x+1)*40).map(e=>{let t=a.find(a=>a.id===e.data.client),i=a.find(a=>a.id===e.data.destinationUnit);return(0,n.jsxs)(e4,{children:[(0,n.jsx)(e9,{children:(0,n.jsx)("button",{className:"record-link",onClick:()=>s(e),children:e.data.name})}),(0,n.jsxs)(e9,{children:[t?(0,n.jsx)("button",{className:"record-link",onClick:()=>s(t),children:t.data.name}):e.data.clientNames||"Клиент требует уточнения",t&&(0,n.jsx)("small",{children:e.data.clientNames})]}),(0,n.jsx)(e9,{children:(0,n.jsx)("span",{className:"badge "+("Перенесён"===e.data.status?"green":""),children:e.data.status})}),(0,n.jsxs)(e9,{children:[i&&(0,n.jsxs)("button",{className:"record-link",onClick:()=>s(i),children:["Открыть новый юнит ",i.data.name]}),(0,n.jsx)("small",{style:{whiteSpace:"pre-line",maxWidth:420},children:e.data.destinationText||"Направление не подтверждено"})]})]},e.id)})})]}),(0,n.jsxs)("div",{className:"toolbar",children:[(0,n.jsxs)("span",{children:[l||"Все группы"," \xb7 Найдено: ",h.length," \xb7 страница ",x+1," из ",p]}),(0,n.jsx)(F,{variant:"outline",disabled:0===x,onClick:()=>c(x-1),children:"Назад"}),(0,n.jsx)(F,{variant:"outline",disabled:x===p-1,onClick:()=>c(x+1),children:"Далее"})]})]})})]})}
const workspaceDiscrepancyStatuses = {
 "Требует проверки": {key:"fresh", label:"Новые", tone:"new"},
 "На проверке": {key:"working", label:"В работе", tone:"working"},
 "Отложено": {key:"deferred", label:"Отложено", tone:"deferred"},
 "Решено": {key:"closed", label:"История", tone:"closed"}
};
const workspaceDiscrepancyGroups = [["finance","Финансы"],["sales","Шахматка"],["contracts","Договоры"],["other","Прочее"]];

function workspaceDiscrepancyCounts(records){
 const counts={open:0,fresh:0,working:0,deferred:0,closed:0};
 for(const {data} of records){
  const category=workspaceDiscrepancyStatuses[data.status];
  if(category)counts[category.key]++;
  if(data.status!=="Решено")counts.open++;
 }
 return counts;
}
function workspaceDiscrepancyCountLabel(counts){
 return "Открытые расхождения: "+counts.open+" · Новые: "+counts.fresh+" · В работе: "+counts.working+" · Отложено: "+counts.deferred;
}
function workspaceDiscrepancyGroup(data){
 const clean=value=>String(value||"").toLowerCase().replaceAll("ё","е");
 const field=clean(data.field);
 const sources=clean([data.sourceA,data.sourceB].join(" "));
 if(["payment","receipt","transfer"].includes(data.entityKind)||/поступлен|платеж|оплат|зачет|дебитор|депозит|возврат|перевложен|график|остаток договора/.test(field))return "finance";
 if(/шахмат|площадь|состав (и площадь|юнитов|проектов)|комплектац|rooftop|статус юнита|статус \/ основание владения|сопоставлени[ея] юнит|несопоставленн\S* юнит|тип юнита|номера апартамента|наличие юнита|приоритетного реестра/.test(field))return "sales";
 if(/договор|сделк|история (владения|продажи)|этапы строительства/.test(field)||data.entityKind==="deal")return "contracts";
 if(/финансист|fact payments|учтенные оплаты/.test(sources))return "finance";
 if(/шахмат|internal units|сверка юнитов|реестры юнитов/.test(sources)&&!["client","agency","agent"].includes(data.entityKind)&&!/аккаунт.менеджер|агентств/.test(field))return "sales";
 return "other";
}

function WorkspaceDiscrepancyRow({record,entity,describe,expanded,toggle,open,edit}){
 const {data}=record;
 const positionId="discrepancy-source-"+record.id;
 const status=workspaceDiscrepancyStatuses[data.status];
 return n.jsxs("div",{className:"workspace-discrepancy-item",children:[
  n.jsxs("button",{type:"button",className:"workspace-discrepancy-row","aria-expanded":expanded,"aria-controls":positionId,onClick:toggle,children:[
   n.jsxs("span",{className:"workspace-discrepancy-row-main",children:[
    n.jsx("strong",{children:data.name}),
    n.jsx("small",{children:[entity?describe(entity):"Связанная запись недоступна",data.field].filter(Boolean).join(" · ")})
   ]}),
   n.jsx("span",{className:"workspace-discrepancy-status "+(status?.tone||""),children:status?.key==="closed"?"Решено":status?.label||data.status}),
   n.jsx("span",{className:"workspace-discrepancy-chevron","aria-hidden":"true",children:expanded?"−":"+"})
  ]}),
  n.jsx("div",{id:positionId,hidden:!expanded,children:expanded&&n.jsxs("div",{className:"workspace-discrepancy-detail",children:[
   n.jsx("dl",{className:"workspace-discrepancy-sources",children:[
    [data.sourceA,data.valueA],[data.sourceB,data.valueB]
   ].map(([source,value],index)=>n.jsxs("div",{children:[
    n.jsx("dt",{children:source||"Источник "+(index+1)}),n.jsx("dd",{children:value||"—"})
   ]},index))}),
   data.resolution&&n.jsxs("p",{className:"workspace-discrepancy-note",children:[n.jsx("strong",{children:"Итог проверки"})," · ",data.resolution]}),
   data.notes&&n.jsxs("p",{className:"workspace-discrepancy-note",children:[n.jsx("strong",{children:"Примечание"})," · ",data.notes]}),
   n.jsxs("div",{className:"workspace-discrepancy-actions",children:[
    n.jsx(F,{variant:"outline",onClick:()=>open(record),children:"Открыть расхождение"}),
    entity&&n.jsx(F,{variant:"outline",onClick:()=>open(entity),children:"Связанная запись"}),
    n.jsx(F,{variant:"outline",onClick:()=>edit(record),children:"Проверить / изменить"})
   ]})
  ]})})
 ]});
}

function WorkspaceDiscrepancies({records,projects,lookup,describe,projectFor,open,edit}){
 const [group,setGroup]=C.useState("finance");
 const [status,setStatus]=C.useState("");
 const [query,setQuery]=C.useState("");
 const [project,setProject]=C.useState("");
 const [selected,setSelected]=C.useState("");
 const [limit,setLimit]=C.useState(30);
 const counts=workspaceDiscrepancyCounts(records);
 const byGroup=Object.fromEntries(workspaceDiscrepancyGroups.map(([key])=>[key,[]]));
 const searched=query.trim().toLowerCase();
 for(const record of records){
  const {data}=record;
  if(status?data.status!==status:data.status==="Решено")continue;
  if(project&&projectFor(record)!==project)continue;
  const entity=lookup(data.entityId);
  if(searched&&![data.name,data.field,data.sourceA,data.sourceB,data.valueA,data.valueB,data.resolution,data.notes,entity&&describe(entity)].join(" ").toLowerCase().includes(searched))continue;
  byGroup[workspaceDiscrepancyGroup(data)].push({record,entity});
 }
 const visible=byGroup[group];
 function refresh(set,value){set(value);setSelected("");setLimit(30)}
 return n.jsxs("section",{className:"panel workspace-discrepancies",children:[
  n.jsxs("div",{className:"workspace-discrepancy-overview",children:[
   n.jsxs("button",{type:"button","aria-pressed":!status,onClick:()=>refresh(setStatus,""),children:[
    n.jsx("strong",{children:counts.open}),n.jsx("span",{children:"Открытые"})
   ]}),
   ...Object.entries(workspaceDiscrepancyStatuses).map(([value,item])=>n.jsxs("button",{
    type:"button","aria-pressed":status===value,onClick:()=>refresh(setStatus,value),children:[
     n.jsx("strong",{children:counts[item.key]}),n.jsx("span",{children:item.label})
    ]
   },value))
  ]}),
  n.jsx("div",{className:"workspace-discrepancy-groups",role:"group","aria-label":"Темы расхождений",children:workspaceDiscrepancyGroups.map(([key,label])=>n.jsxs("button",{
   type:"button","aria-pressed":group===key,onClick:()=>refresh(setGroup,key),children:[label,n.jsx("span",{children:byGroup[key].length})]
  },key))}),
  n.jsxs("div",{className:"workspace-discrepancy-filters",children:[
   n.jsx("input",{type:"search","aria-label":"Поиск расхождений",placeholder:"Поиск по записи, источнику или значению",value:query,onChange:event=>refresh(setQuery,event.target.value)}),
   n.jsxs("select",{"aria-label":"Проект",value:project,onChange:event=>refresh(setProject,event.target.value),children:[
    n.jsx("option",{value:"",children:"Все проекты"}),
    ...projects.map(row=>n.jsx("option",{value:row.id,children:row.data.name},row.id))
   ]})
  ]}),
  n.jsx("div",{className:"workspace-discrepancy-list",children:visible.slice(0,limit).map(({record,entity})=>n.jsx(WorkspaceDiscrepancyRow,{
   record,entity,describe,expanded:selected===record.id,toggle:()=>setSelected(selected===record.id?"":record.id),open,edit
  },record.id))}),
  !visible.length&&n.jsx("p",{className:"workspace-discrepancy-empty",children:"В этой теме по выбранным условиям ничего нет."}),
  visible.length>limit&&n.jsx(F,{variant:"outline",className:"workspace-discrepancy-more",onClick:()=>setLimit(limit+30),children:"Показать ещё "+Math.min(30,visible.length-limit)})
 ]});
}

function stageTrackerScheduleAmounts(plan,schedule){
 const amounts=schedule?.amountsUSD;
 if(schedule?.year!==plan.year||!Array.isArray(amounts)||amounts.length!==12||!amounts.every(Number.isFinite))return null;
 // The sourced January total includes the 72,000 USD payment excluded from this tracker.
 if(plan.year===2027&&amounts[0]===641655)return [amounts[0]-72000,...amounts.slice(1)];
 return amounts;
}

function renderStageTracker(root,plan,schedule){
 const item=(tag,cls,txt)=>{
  const el=document.createElement(tag);
  if(cls)el.className=cls;
  if(txt!=null)el.textContent=txt;
  return el;
 };
 const money=amount=>amount.toLocaleString("ru-RU",{minimumFractionDigits:amount%1?2:0,maximumFractionDigits:2})+" USD";
 const months="Январь Февраль Март Апрель Май Июнь Июль Август Сентябрь Октябрь Ноябрь Декабрь".split(" ");
 const sum=points=>points.reduce((total,x)=>total+x.amount,0);
 const lines=plan.lines;
 const projects=[...new Set(lines.map(line=>line.project))];
 const bar=item("div","st-bar");
 const metric=item("div","st-metric");
 const metricLabel=item("span");
 const total=item("strong");
 metric.append(metricLabel,total);
 const select=item("select","st-choose");
 select.setAttribute("aria-label","Выберите проект");
 select.add(new Option("Все проекты",""));
 projects.forEach(p=>select.add(new Option(p,p)));
 const filter=item("div","st-filter");
 filter.append(select);
 bar.append(metric,filter);
 const scheduleAmounts=stageTrackerScheduleAmounts(plan,schedule);
 const scheduleSource=item("a","st-schedule-source","Годовой план ↗");
 if(schedule?.source?.url?.startsWith("https://docs.google.com/spreadsheets/")){
  scheduleSource.href=schedule.source.url;
  scheduleSource.target="_blank";
  scheduleSource.rel="noopener noreferrer";
 }
 const annualSplit=item("dl","st-annual-split");
 bar.append(scheduleSource,annualSplit);
 const views=item("div","st-views");
 views.setAttribute("role","group");
 views.setAttribute("aria-label","Виды плана строительства");
 const scheduleView=item("button","st-view-schedule","Платежи по графику + привязки к этапам");
 const projectView=item("button","st-view-stages","Привязки к этапам по проектам");
 const monthView=item("button","st-view-stages","Привязки к этапам по месяцам");
 const viewButtons={schedule:scheduleView,projects:projectView,stages:monthView};
 let view="schedule";
 for(const [key,button] of Object.entries(viewButtons)){
  button.type="button";
  button.onclick=()=>{if(view!==key){view=key;draw()}};
  views.append(button);
 }
 const stageName=p=>p.stage?"Этап "+p.stage+(p.keys?" + ключи":""):"Ключи";
 function descriptionFor(p){
  const el=item("span","st-description",p.event);
  if(p.deadlineText)el.append(item("span","st-due"," "+p.deadlineText));
  if(p.stage&&p.keys)el.append(item("span","st-keys"," Передача ключей."));
  return el;
 }
 const blockBName="Блок B";
 const blockBComposition="В блок B входят апартаменты, смарт-виллы и пентхаусы.";
 const legacyBlockBNote="В годовом плане блок B обозначен как Villa. В согласовании для блока B указаны апартаменты, Smartvillas и пентхаусы. Привязка предварительная.";
 const isBlockB=line=>line.project==="Pandawa Dream"&&line.block===blockBName;
 const stageNote=(line,point)=>isBlockB(line)&&point.note===legacyBlockBNote?"":point.note;
 function appendStageNote(detail,line,point){
  if(isBlockB(line))detail.append(item("div","st-composition",blockBComposition));
  const note=stageNote(line,point);
  if(note)detail.append(item("div","st-note",note));
 }
 function paymentSplit(scheduled,byStage){
  return [
   ["schedule","Платежи по графику",scheduled],
   ["stages","Привязки к этапам",byStage]
  ].map(([kind,label,amount])=>{
   const cell=item("div","st-split-item st-split-"+kind);
   cell.append(item("dt","",label),item("dd","",money(amount)));
   return cell;
  });
 }
 function drawMonths(visible,amountsByMonth){
  const groups=months.map(()=>[]);
  for(const line of visible){
   for(const point of line.points)groups[point.month-1].push({line,point});
  }
  groups.forEach((rows,i)=>{
   if(!rows.length&&!amountsByMonth)return;
   const scheduledAmount=amountsByMonth?.[i]??0;
   const stageAmount=sum(rows.map(row=>row.point));
   const group=item("details",amountsByMonth?"st-period st-combined":"st-period");
   group.open=true;
   const heading=item("summary","st-period-head");
   heading.append(item("strong","",months[i]+" "+plan.year),
    item("strong","st-period-total",money(stageAmount+scheduledAmount)));
   const columns=item("div","st-columns");
   columns.setAttribute("aria-hidden","true");
   for(const label of ["Проект и блок","Этап","Срок работ","Ожидается"])columns.append(item("span","",label));
   group.append(heading);
   if(amountsByMonth){
    const split=item("dl","st-month-split");
    split.append(...paymentSplit(scheduledAmount,stageAmount));
    group.append(split);
   }
   if(rows.length)group.append(columns);
   for(const {line,point} of rows){
    const row=item("details","st-installment");
    const top=item("summary","st-month-row");
    const block=pandawaDreamBlockLabel(line.project,line.block);
    const village=block===pandawaDreamVillage.name;
    const title=item("span","st-project",village?block:line.project);
    if(block&&!village)title.append(item("span","st-part",block));
    const label=item("span","st-label",stageName(point));
    if(point.progress==="current"){
     label.append(item("span","st-chip","Сейчас"));
     row.classList.add("st-in-progress");
    }
    const date=item("span","st-date",point.deadline||"Срок не указан");
    date.setAttribute("aria-label","Срок работ · "+date.textContent);
    top.append(title,label,date,item("strong","st-month-money",money(point.amount)));
    const detail=item("div","st-detail");
    detail.append(descriptionFor(point));
    appendStageNote(detail,line,point);
    row.append(top,detail);
    group.append(row);
   }
   list.append(group);
  });
 }
 const list=item("div","st-list");
 function draw(){
  const showSchedule=view==="schedule";
  const visible=showSchedule?lines:lines.filter(line=>!select.value||line.project===select.value);
  const stageTotal=sum(visible.flatMap(line=>line.points));
  const scheduleTotal=scheduleAmounts?.reduce((result,value)=>result+value,0)??0;
  metricLabel.textContent=showSchedule?"План поступлений на "+plan.year+" год":"Поступления в "+plan.year+" году при выполнении этапов";
  bar.classList.toggle("st-annual",showSchedule);
  annualSplit.hidden=!showSchedule||!scheduleAmounts;
  if(showSchedule&&scheduleAmounts)annualSplit.replaceChildren(...paymentSplit(scheduleTotal,stageTotal));
  total.textContent=showSchedule&&!scheduleAmounts?"—":money(stageTotal+(showSchedule?scheduleTotal:0));
  filter.hidden=showSchedule;
  scheduleSource.hidden=!showSchedule||!scheduleSource.hasAttribute("href");
  list.replaceChildren();
  for(const [key,button] of Object.entries(viewButtons))button.setAttribute("aria-pressed",String(view===key));
  if(showSchedule&&!scheduleAmounts){
   list.append(item("p","","График платежей пока не загружен."));
   return;
  }
  if(view!=="projects"){drawMonths(visible,showSchedule?scheduleAmounts:null);return}
  for(const line of visible){
   const {project}=line,block=pandawaDreamBlockLabel(project,line.block);
   const village=block===pandawaDreamVillage.name;
   const points=line.currentWork&&!line.points.some(p=>p.stage===line.currentWork.stage)
    ? [...line.points,line.currentWork].sort((a,b)=>a.stage-b.stage)
    : line.points;
   const card=item("section","st-card");
   const head=item("div","st-head");
   const title=item("h2","",village?block:project);
   if(block&&!village)title.append(item("span","st-block",block));
   head.append(title,item("strong","st-sum",money(sum(line.points))));
   const rail=item("div","st-rail");
   rail.setAttribute("role","group");
   rail.setAttribute("aria-label",village?block:[project,block].filter(Boolean).join(" "));
   const detail=item("div","st-detail");
   detail.setAttribute("aria-live","polite");
   const buttons=points.map((p,i)=>{
    const label=stageName(p);
    const workOnly=p===line.currentWork;
    const button=item("button","st-point");
    button.type="button";
    const month=item("span","st-month",workOnly?"Сейчас":months[p.month-1]);
    if(workOnly)button.classList.add("st-work-only");
    const dot=item("span","st-dot");
    const number=item("strong","st-stage",label);
    if(p.progress==="current"){
     button.classList.add("st-current");
     button.setAttribute("aria-current","step");
     if(!workOnly)number.append(item("span","st-chip","Сейчас"));
    }
    const date=item("span","st-quarter",p.deadline?"Срок · "+p.deadline:"Срок не указан");
    const price=workOnly?item("span","st-no-payment","Без платежа в плане"):item("strong","st-price",money(p.amount));
    button.append(month,dot,number,date,price);
    const note=stageNote(line,p);
    if(note)button.title=note;
    button.onclick=()=>{
     choose(i);
     if(rail.scrollWidth>rail.clientWidth){
      rail.scrollLeft=button.offsetLeft+(button.offsetWidth-rail.clientWidth)/2;
     }
    };
    rail.append(button);
    return button;
   });
   function choose(index){
    const point=points[index];
    buttons.forEach((b,j)=>b.setAttribute("aria-pressed",String(index===j)));
    const event=item("div","st-event");
    event.classList.toggle("st-active-description",point.progress==="current");
    event.append(item("strong","",stageName(point)),descriptionFor(point));
    detail.replaceChildren(event);
    appendStageNote(detail,line,point);
   }
   const currentIndex=points.findIndex(p=>p.progress==="current");
   choose(Math.max(0,currentIndex));
   if(currentIndex>0)requestAnimationFrame(()=>{
    const target=buttons[currentIndex];
    if(rail.isConnected&&target.getAttribute("aria-pressed")==="true"&&rail.scrollWidth>rail.clientWidth){
     rail.scrollLeft=target.offsetLeft+(target.offsetWidth-rail.clientWidth)/2;
    }
   });
   card.append(head,rail,detail);
   list.append(card);
  }
 }
 select.onchange=draw;
 root.replaceChildren(views,bar,list);
 draw();
}
function StageTracker({rows}){
 const host=C.useRef(null);
 const calendar=rows.find(row=>row.kind==="expectedPaymentCalendar"&&row.data?.stageTracker2027)?.data;
 const plan=calendar?.stageTracker2027;
 const schedule=calendar?.stageTrackerSchedule2027;
 C.useEffect(()=>{
  if(host.current&&plan?.lines?.length)renderStageTracker(host.current,plan,schedule);
 },[plan,schedule]);
 return n.jsxs("section",{className:"st-tracker",children:[
  n.jsx("style",{children:`
.workspace.st-workspace{align-content:start;justify-content:flex-start;gap:16px;min-width:0}
.st-workspace .page-heading{margin:0}
.st-workspace .page-heading p:empty{display:none}
.st-tracker,.st-content,.st-list,.st-card{min-width:0}
.st-tracker{color:#17263e;font-variant-numeric:tabular-nums;--st-schedule-ink:#255e59;--st-schedule-tint:rgba(44,135,125,.075);--st-schedule-line:rgba(44,135,125,.17);--st-stage-ink:#7b4b23;--st-stage-tint:rgba(180,117,53,.075);--st-stage-line:rgba(180,117,53,.18);--st-stage-selected:rgba(180,117,53,.115);--st-stage-accent:#a16d3c}
.st-bar,.st-head,.st-metric,.st-head h2,.st-event{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.st-bar,.st-head{justify-content:space-between}
.st-bar{margin-bottom:14px}
.st-metric span,.st-quarter{color:#566d8e;font-size:13px}
.st-metric strong{font-size:clamp(22px,2vw,24px);color:#193f74;letter-spacing:-.4px}
.st-filter{position:relative;min-width:210px;color:#203550}
.st-filter::after{content:"";position:absolute;right:15px;top:50%;width:6px;height:6px;border:solid currentColor;border-width:0 1.5px 1.5px 0;transform:translateY(-70%) rotate(45deg);pointer-events:none}
.st-choose{appearance:none;font:inherit;font-size:14px;width:100%;height:37px;padding:0 32px 0 12px;color:inherit;background:white;border:1px solid #ccd9eb;border-radius:9px}
.st-list{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}
.st-card{border-radius:14px;border:1px solid #d7e2f1;background:white;box-shadow:0 2px 5px #18396e05;overflow:hidden}
.st-head{padding:15px 20px;border-bottom:1px solid #e6edf7}
.st-head h2{font-size:18px;font-weight:700;margin:0;line-height:1.4;letter-spacing:-.25px;gap:9px}
.st-block,.st-event strong{color:var(--st-stage-ink);background:var(--st-stage-tint);font-weight:600;font-size:13px;line-height:1.45;letter-spacing:normal;padding:3px 10px;border-radius:7px}
.st-sum{font-size:18px;color:var(--st-stage-ink)}
.st-rail{display:flex;position:relative;overflow:auto;padding:11px 14px;scroll-snap-type:x proximity;scroll-padding-inline:14px}
.st-point{position:relative;display:flex;flex:1 0 145px;max-width:50%;flex-direction:column;align-items:center;gap:0;scroll-snap-align:center;border:none;background:white;color:inherit;border-radius:10px;padding:8px 0;cursor:pointer;font:inherit;line-height:1.4}
.st-point:only-child{max-width:230px}
.st-point:hover,.st-point.st-current,.st-point.st-current:hover{background:var(--st-stage-tint)}
.st-point[aria-pressed=true]{background:var(--st-stage-selected)}
.st-point:focus-visible,.st-choose:focus-visible{outline:2px solid var(--st-stage-accent);outline-offset:-2px}
.st-month{color:#41597d;font-size:13px;font-weight:600}
.st-dot{width:100%;height:29px;display:grid;place-items:center;position:relative}
.st-dot:before{position:absolute;content:"";width:100%;height:2px;background:var(--st-stage-line);top:calc(50% - 1px)}
.st-point:first-child .st-dot:before{left:50%;width:50%}
.st-point:last-child .st-dot:before{right:50%;width:50%}
.st-point:only-child .st-dot:before{display:none}
.st-dot:after{content:"";height:12px;width:12px;box-sizing:border-box;border-radius:50%;border:2px solid var(--st-stage-accent);background:white;z-index:1}
.st-point[aria-pressed=true] .st-dot:after,.st-point.st-current .st-dot:after{background:var(--st-stage-accent);border:2px solid white;box-shadow:0 0 0 2px var(--st-stage-accent),0 0 0 5px var(--st-stage-line);width:14px;height:14px}
.st-point[aria-pressed=true] .st-month,.st-point[aria-pressed=true] .st-stage{color:var(--st-stage-ink)}
.st-stage{font-size:14px}
.st-quarter{font-size:12px;margin-top:2px}
.st-price{font-size:17px;color:var(--st-stage-ink);white-space:nowrap;margin-top:6px}
.st-detail{border-top:1px solid var(--st-stage-line);padding:12px 20px;background:#fcfaf7;line-height:1.45;font-size:14px}
.st-event{flex-wrap:nowrap;align-items:baseline;color:#253c5f}
.st-event strong{white-space:nowrap}
.st-flag{display:inline-block;background:#ffedc6;color:#905700;width:16px;line-height:16px;border-radius:50%;margin-left:5px;font-size:12px}
.st-note,.st-composition{font-size:12px;margin-top:8px}
.st-note{color:#8c5310}
.st-composition{color:#566d8e}
@media(max-width:680px){
.st-bar,.st-metric{align-items:flex-start;flex-direction:column;gap:6px}
.st-filter{width:100%;min-width:0;margin-top:4px}
.st-head,.st-detail{padding:12px}
.st-head h2{font-size:16px}
.st-head{gap:5px}
.st-sum{font-size:16px}
.st-rail{padding:7px;scroll-padding-inline:7px}
.st-point{flex-basis:max(136px,50%)}
.st-price{font-size:14px}
.st-event{display:grid;gap:5px;justify-items:start}
.st-detail{font-size:13px}
}

.st-description{min-width:0;overflow-wrap:anywhere;white-space:normal}
.st-due{color:#455f80}
.st-keys{font-weight:600}
.st-current .st-stage{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:4px}
.st-chip{font-size:10px;line-height:16px;letter-spacing:0;font-weight:700;padding:0 5px;border-radius:6px;background:var(--st-stage-tint);color:var(--st-stage-ink)}

.st-point.st-current[aria-pressed=true]{box-shadow:inset 0 0 0 1px var(--st-stage-line);background:var(--st-stage-selected)}
.st-point.st-current :is(.st-stage,.st-month,.st-price){color:var(--st-stage-ink)}
@media(max-width:680px){.st-current .st-stage{font-size:12px}.st-chip{font-size:10px;padding:0 4px}}

.st-no-payment{color:#6d6257;font-size:12px;margin-top:8px}
.st-point.st-current .st-quarter{color:#6d6257}
.st-event.st-active-description strong{background:var(--st-stage-selected);color:var(--st-stage-ink)}
.st-content{container-type:inline-size}
.st-views{display:inline-flex;max-width:100%;padding:3px;gap:3px;border-radius:10px;background:#e5ecf8;margin-bottom:14px}
.st-views button{border:0;border-radius:8px;background:transparent;color:#38537c;cursor:pointer;font:inherit;font-weight:600;font-size:13px;line-height:1.3;padding:8px 13px}
.st-views button:hover{background:#f5faff}
.st-views button:focus-visible,.st-period summary:focus-visible{outline:2px solid #5590ed;outline-offset:-2px}
.st-period{overflow:hidden;min-width:0;background:white;border:1px solid #d6e1f2;border-radius:13px}
.st-period summary{list-style:none;cursor:pointer}
.st-period summary::-webkit-details-marker{display:none}
.st-period-head{display:flex;align-items:center;gap:12px;line-height:1.35;font-size:16px;background:var(--st-stage-tint);color:var(--st-stage-ink);padding:12px 18px}
.st-period-head:before,.st-month-row:before{content:"";display:block;width:7px;height:7px;border-right:2px solid;border-bottom:2px solid;transform:rotate(-45deg);color:var(--st-stage-accent);flex:none}
.st-period[open]>.st-period-head:before,.st-installment[open]>.st-month-row:before{transform:rotate(45deg) translate(-1px,-1px)}
.st-period-total{margin-left:auto;font-size:clamp(16px,1.6vw,19px);color:var(--st-stage-ink);white-space:nowrap}
.st-columns,.st-month-row{display:grid;grid-template-columns:minmax(0,2.4fr) minmax(120px,1fr) minmax(96px,.9fr) minmax(130px,1fr);align-items:center;gap:12px;padding:10px 18px 10px 38px;line-height:1.45}
.st-columns{font-size:12px;font-weight:600;background:#f5f8fd;color:#556d90;padding-block:7px}
.st-columns span:last-child,.st-month-money{text-align:right}
.st-month-row{position:relative;font-size:14px;border-top:1px solid #e5edf7}
.st-month-row:before{position:absolute;left:19px;width:6px;height:6px;border-width:0 1.5px 1.5px 0}
.st-month-row:hover,.st-installment[open]>.st-month-row{background:var(--st-stage-tint)}
.st-in-progress>.st-month-row .st-label{width:fit-content;color:var(--st-stage-ink);background:var(--st-stage-tint);border-radius:6px;padding:2px 6px;gap:4px}
.st-in-progress .st-chip{background:transparent;color:inherit;padding:0 2px;font-weight:600}
.st-project,.st-label{display:flex;flex-wrap:wrap;align-items:center;gap:2px 8px;font-weight:600}
.st-part,.st-date{font-size:13px;font-weight:400;color:#506689}
.st-label{color:#23477f;font-size:13px}
.st-month-money{font-size:clamp(15px,1.3vw,17px);color:var(--st-stage-ink);white-space:nowrap}
@container(max-width:650px){
 .st-period-head{padding:11px 12px;font-size:14px;gap:9px}
 .st-columns{display:none}
 .st-month-row{grid-template-columns:1fr auto;gap:4px 6px;padding:10px 10px 10px 26px;font-size:13px}
 .st-month-row:before{left:10px}
 .st-project{grid-column:1/-1}
 .st-label{grid-column:1;grid-row:2}
 .st-date{grid-row:3;grid-column:1/-1;font-size:12px}
 .st-date:before{content:"Срок работ · "}
 .st-month-money{grid-row:2;grid-column:2}
 .st-views button{font-size:12px;padding:8px}
}
@container(max-width:340px){
 .st-period-head{font-size:13px;flex-wrap:wrap}
 .st-month-row{display:flex;flex-wrap:wrap;align-items:center}
 .st-project,.st-date{width:100%}
 .st-month-money{margin-left:auto}
 .st-views button{padding:8px 6px}
}


.st-tracker [hidden]{display:none!important}
.st-views{flex-wrap:wrap;gap:4px;padding:4px;background:#e7edf6;border:1px solid #dce5f2;margin-bottom:14px}
.st-views button{padding:9px 13px;text-align:left}
.st-views button:hover{background:#f1f5fb}
.st-views [aria-pressed=true],.st-views [aria-pressed=true]:hover{background:white;box-shadow:0 1px 4px #1c39602c}
.st-views .st-view-schedule{color:var(--st-schedule-ink)}
.st-views .st-view-stages{color:var(--st-stage-ink)}
.st-bar:not(.st-annual) .st-metric strong{color:var(--st-stage-ink)}
.st-annual{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:14px;align-items:start;background:#f9fbff;border:1px solid #d9e4f2;border-radius:15px;padding:15px 17px}
.st-annual .st-metric{display:grid;gap:2px}
.st-annual .st-metric strong{font-size:clamp(23px,4.5cqw,31px);color:#193f74;letter-spacing:-.55px;line-height:1.25}
.st-schedule-source{width:fit-content;padding:4px 0;color:#28538c;font-size:12px;font-weight:600}
.st-schedule-source:hover{text-decoration:underline;text-underline-offset:3px}
.st-annual-split,.st-month-split{display:grid;grid-template-columns:minmax(0,1fr);gap:6px;margin:0}
.st-annual-split{grid-column:1/-1}
.st-split-item{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:baseline;gap:6px 16px;min-width:0;border-radius:8px;padding:7px 12px;border:1px solid transparent}
.st-split-item dt{font-size:12px;font-weight:600;line-height:1.35}
.st-split-item dd{font-size:clamp(14px,3.4cqw,18px);line-height:1.3;margin:0;font-weight:680;text-align:right;white-space:nowrap}
.st-split-schedule{background:var(--st-schedule-tint);border-color:var(--st-schedule-line);color:var(--st-schedule-ink)}
.st-split-stages{background:var(--st-stage-tint);border-color:var(--st-stage-line);color:var(--st-stage-ink)}
.st-combined{border-color:#dbe5f2}
.st-combined>.st-period-head{background:#f5f8fe;color:#22436c;padding:12px 15px;border-bottom:1px solid #eaf0f8}
.st-combined>.st-period-head:hover{background:#edf4fc}
.st-combined>.st-period-head:before{color:#43628a}
.st-combined .st-period-total{font-size:clamp(16px,3.2cqw,22px);letter-spacing:-.2px;color:#193f74}
.st-month-split{padding:9px 14px}
.st-combined .st-columns{border-top:1px solid #e8eef7;background:#f8fafd}
.st-combined .st-installment>.st-month-row{border-top-color:var(--st-stage-line)}
@container(max-width:550px){
 .st-views{display:grid;width:100%;grid-template-columns:1fr}
 .st-views button{padding:8px 10px}
 .st-annual{gap:9px;padding:11px}
 .st-combined>.st-period-head{padding:10px 11px}
 .st-month-split{padding:8px 10px}
 .st-split-item{gap:6px 10px;padding:6px 9px}
}
@container(max-width:365px){
 .st-annual{grid-template-columns:minmax(0,1fr)}
 .st-schedule-source{padding:0}
 .st-month-split,.st-annual-split{gap:5px}
}
`}),
  plan?.lines?.length?n.jsx("div",{ref:host,className:"st-content"}):n.jsx("p",{children:"План по этапам пока не загружен."})
 ]});
}

const workspaceSectionHashes={"unit-search":"#client-search","stage-tracker":"#stage-tracker","stage-payments":"#payment-plan",transfers:"#reinvestments","clients-platform":"#clients-platform"};
const primaryWorkspaceSections=[
 ["overview","Обзор",G.A],
 ["projects","Проекты и юниты",Q.A],
 ["stage-tracker","Этапы строительства",es.A],
 ["stage-payments","Ожидаемые платежи 2027 (демо-версия)",et.A],
 ["transfers","Перевложения",el.A],
 ["clients-platform","Clients Platform (демо-версия)",ee.A],
 ["discrepancies","Расхождения",er.A],
 ["team","Команда и доступ",ec.A]
];

function ClientsPlatformDemo({onNavigate}){
 const sections=[
  ["unit-search","Карточка клиента","Юниты, оплаты и остатки по клиенту",ef.A],
  ["deals","Сделки","Клиенты, объекты и условия сделок",ea.A],
  ["payments","Графики платежей","Плановые платежи и их статусы",et.A],
  ["receipts","Поступления","Подтверждённые оплаты клиентов",en.A]
 ];
 return n.jsxs("section",{className:"panel clients-platform-demo","aria-label":"Рабочие разделы Clients Platform",children:[
  n.jsx("div",{className:"clients-platform-demo-grid",children:sections.map(([route,label,description,Icon])=>n.jsxs("button",{
   type:"button",className:"clients-platform-link",onClick:()=>onNavigate(route),children:[
    n.jsx(Icon,{size:18,"aria-hidden":true}),n.jsxs("span",{children:[n.jsx("strong",{children:label}),n.jsx("small",{children:description})]}),n.jsx(ep.A,{size:16,"aria-hidden":true})
   ]},route))}),
  n.jsx("a",{className:"record-link",href:"https://lb-clientplatform.planbd.com/",target:"_blank",rel:"noreferrer",children:"Открыть рабочую Clients Platform ↗"})
 ]});
}

function catalogUpdateCaption(rows){
 let latest=0;
 for(const row of rows)latest=Math.max(latest,Date.parse(row.updated)||0);
 if(!latest)return null;
 const date=new Date(latest);
 const baliDay=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Makassar",year:"numeric",month:"2-digit",day:"2-digit"}).format(date);
 return n.jsxs("p",{children:["Обновлено ",n.jsx("time",{dateTime:baliDay,children:constructionDateText(baliDay)})]});
}

function workspaceTransferDrafts(rows){
 const lookup=portfolioSnapshotIndex(rows).byId;
 return rows.filter(row=>row.kind==="transfer"&&row.data.status!=="Отменено").map(row=>{
  const draft=row.data,from=lookup.get(draft.from)?.data,to=lookup.get(draft.to)?.data;
  const sourceUnit=lookup.get(from?.unit),destinationUnit=lookup.get(to?.unit);
  const customer=lookup.get(to?.client||from?.client);
  return {
   id:row.id,record:row,client:customer?.data.name||draft.name,clientKey:customer?.data.name,
   fromProject:effectiveUnitProject(rows,sourceUnit)?.data.name,fromUnit:sourceUnit?.data.name,
   toProject:effectiveUnitProject(rows,destinationUnit)?.data.name,toUnit:destinationUnit?.data.name,
   state:draft.status==="Подтверждено"?"completed":"pending",status:draft.status||"Черновик",
   amountUSD:Number.isFinite(draft.amount)?draft.amount:null,note:draft.notes
  };
 });
}

function reinvestmentTotals(entries){
 const clients=new Set(entries.map(entry=>String(entry.clientKey||entry.client||entry.id).normalize("NFKC").trim().toLowerCase().replace(/\s+/g," ")));
 let cents=0,missing=0;
 for(const entry of entries){
  if(Number.isFinite(entry.amountUSD))cents+=Math.round(entry.amountUSD*100);
  else missing++;
 }
 return {clients:clients.size,amountUSD:cents/100,missing,entries:entries.length};
}

function ReinvestmentDisclosure({title,entries,open,onOpenRecord}){
 const total=reinvestmentTotals(entries);
 return n.jsxs("details",{className:"panel reinvestment-disclosure",open,children:[
  n.jsxs("summary",{children:[
   n.jsx(ep.A,{size:18,"aria-hidden":true}),n.jsx("strong",{children:title}),
   n.jsxs("span",{children:[russianCount(total.clients,"клиент","клиента","клиентов")," · ",entries.length>total.missing?g(total.amountUSD)+" USD":"сумма —"]})
  ]}),
  entries.length?n.jsx("div",{className:"reinvestment-table-wrap",children:n.jsxs("table",{className:"reinvestment-table",children:[
   n.jsx("thead",{children:n.jsx("tr",{children:["Клиент","Исходный проект","Новый проект","Сумма, USD","Статус"].map(label=>n.jsx("th",{scope:"col",children:label},label))})}),
   n.jsx("tbody",{children:entries.map(entry=>n.jsxs("tr",{children:[
    n.jsxs("td",{children:[entry.record?n.jsx("button",{type:"button",className:"record-link",onClick:()=>onOpenRecord(entry.record),children:entry.client}):n.jsx("strong",{children:entry.client||"—"}),entry.account&&n.jsx("small",{children:entry.account})]}),
    n.jsxs("td",{children:[entry.fromProject||"—",entry.fromUnit&&n.jsx("small",{children:entry.fromUnit})]}),
    n.jsxs("td",{children:[entry.toProject||"Не определён",entry.toUnit&&n.jsx("small",{children:entry.toUnit})]}),
    n.jsx("td",{className:"reinvestment-money",children:Number.isFinite(entry.amountUSD)?g(entry.amountUSD):"—"}),
    n.jsxs("td",{children:[n.jsx("span",{className:"reinvestment-status "+entry.state,children:entry.status}),
     entry.date&&n.jsx("small",{children:n.jsx("time",{dateTime:entry.date,children:constructionDateText(entry.date)})}),
     (entry.note||entry.sourceUrl)&&n.jsxs("details",{className:"reinvestment-note",children:[
      n.jsx("summary",{children:"Подробнее"}),entry.note&&n.jsx("p",{children:entry.note}),
      entry.sourceUrl&&n.jsx("a",{href:entry.sourceUrl,target:"_blank",rel:"noreferrer",children:"Строка в источнике ↗"})
     ]})]})
   ]},entry.id))})
  ]})}):n.jsx("p",{className:"reinvestment-empty",children:"По выбранным условиям записей нет."})
 ]});
}

function ReinvestmentOverview({rows,onOpenRecord}){
 const [origin,setOrigin]=C.useState(""),[destination,setDestination]=C.useState(""),[status,setStatus]=C.useState("");
 const register=sourceFinanceSummaryRecord(rows)?.data.reinvestmentRegister;
 const entries=C.useMemo(()=>[...(Array.isArray(register?.entries)?register.entries:[]),...workspaceTransferDrafts(rows)], [rows,register]);
 const optionList=field=>[...new Set(entries.map(entry=>entry[field]).filter(Boolean))].sort((left,right)=>left.localeCompare(right,"ru"));
 const matches=entries.filter(entry=>(!origin||entry.fromProject===origin)&&(!destination||entry.toProject===destination)&&(!status||entry.status===status));
 const pending=matches.filter(entry=>entry.state==="pending"),completed=matches.filter(entry=>entry.state==="completed");
 const toDo=reinvestmentTotals(pending),done=reinvestmentTotals(completed),withoutUnit=reinvestmentTotals(pending.filter(entry=>!entry.toUnit));
 const filter=(label,value,update,options)=>n.jsxs("label",{children:[n.jsx("span",{children:label}),n.jsxs("select",{value,onChange:event=>update(event.target.value),children:[n.jsx("option",{value:"",children:"Все"}),...options.map(item=>n.jsx("option",{value:item,children:item},item))]})]});
 const metric=(label,total,{amountLabel,destinationOnly=false}={})=>n.jsxs("div",{className:"panel reinvestment-metric",children:[n.jsx("dt",{children:label}),n.jsx("dd",{children:russianCount(total.clients,"клиент","клиента","клиентов")}),
  n.jsx("p",{children:destinationOnly?"Среди клиентов в работе":total.missing===total.entries&&total.entries>0?"Сумма уточняется":g(total.amountUSD)+" USD"}),
  !destinationOnly&&amountLabel&&total.entries>total.missing&&n.jsx("small",{children:amountLabel}),
  !destinationOnly&&total.missing>0&&total.entries>total.missing&&n.jsx("small",{children:"Сумма ещё уточняется по "+russianCount(total.missing,"записи","записям","записям")})]});
 if(!register&&!entries.length)return n.jsx("p",{className:"muted-note",children:"Данные перевложений пока не загружены."});
 return n.jsxs("section",{className:"reinvestment-overview","aria-label":"Сводка перевложений",children:[
  n.jsxs("div",{className:"reinvestment-filters",children:[filter("Исходный проект",origin,setOrigin,optionList("fromProject")),filter("Новый проект",destination,setDestination,optionList("toProject")),filter("Статус",status,setStatus,optionList("status")),(origin||destination||status)&&n.jsx("button",{type:"button",className:"record-link",onClick:()=>{setOrigin("");setDestination("");setStatus("")},children:"Сбросить"})]}),
  n.jsxs("dl",{className:"reinvestment-metrics",children:[metric("В работе",toDo),metric("Перевложены",done,{amountLabel:"По реестру и подтверждённым зачётам"}),metric("Без нового юнита",withoutUnit,{destinationOnly:true})]}),
  n.jsx(ReinvestmentReservedUnits,{rows}),
  n.jsx(ReinvestmentDisclosure,{title:"В работе",entries:pending,open:true,onOpenRecord}),
  n.jsx(ReinvestmentDisclosure,{title:"Перевложены",entries:completed,onOpenRecord}),
  register?.checkedDate&&n.jsxs("p",{className:"reinvestment-checked",children:["Проверено ",n.jsx("time",{dateTime:register.checkedDate,children:constructionDateText(register.checkedDate)})]})
 ]});
}

function ReinvestmentReservedUnits({rows}){
 const catalog=(portfolioSnapshotIndex(rows).byKind.get("unit")||[]).filter(unit=>{
  const project=effectiveUnitProject(rows,unit);
  return project&&project.data.recordType!=="Исторический"&&project.data.catalogExcluded!=="Да"&&
   unit.data.recordType!=="Исторический"&&unitDisplayStatus(unit)==="Резерв под перевложение";
 });
 const units=[...new Map(catalog.map(unit=>[unit.id,unit])).values()];
 const groupNames=new Map();
 for(const unit of units){
  const project=effectiveUnitProject(rows,unit);
  const block=portfolioSnapshotIndex(rows).byId.get(unit.data.block);
  const title=block?.id===pandawaDreamVillage.id?"Pandawa Dream Village":
   block?.data.name?.includes("Coastal Village")?"Coastal Village":portfolioProjectDisplayName(project);
  const group=groupNames.get(title)||[];
  group.push(unit);
  groupNames.set(title,group);
 }
 return n.jsxs("details",{className:"panel reinvestment-disclosure",children:[
  n.jsxs("summary",{children:[n.jsx("strong",{children:"Бронь под перевложение по всему Портфелю"}),
   n.jsx("span",{children:russianCount(units.length,"юнит","юнита","юнитов")})]}),
  n.jsx("ul",{children:[...groupNames].sort(([a],[b])=>a.localeCompare(b,"ru")).map(([name,items])=>n.jsxs("li",{children:[
   n.jsx("strong",{children:name+" · "+items.length}),
   n.jsx("ul",{children:items.slice().sort((a,b)=>String(a.data.name).localeCompare(String(b.data.name),"ru",{numeric:true})).map(unit=>n.jsx("li",{
    children:[unit.data.name,unitBookingClientName(unit)&&" · "+unitBookingClientName(unit)]
   },unit.id))})
  ]},name))})
 ]});
}
const secondaryWorkspaceSections=[
 ["clients","Клиенты",ee.A],
 ["agencies","Агентства",Q.A],
 ["deals","Сделки",ea.A],
 ["payments","Платежи",et.A],
 ["receipts","Поступления",en.A],
 ["stages","Справочник этапов",es.A],
 ["audit","Журнал изменений",ed.A]
];
let aR=[...primaryWorkspaceSections,...secondaryWorkspaceSections,["unit-search","Поиск",ef.A]],aE={projects:"project",clients:"client",agencies:"agency",deals:"deal",payments:"payment",receipts:"receipt",stages:"stage",transfers:"transfer",discrepancies:"discrepancy"},aK={overview:"Поступления, объекты и сделки в одном пространстве",projects:"Структура объектов и расположение юнитов",clients:"Контакты, сделки и история отношений",agencies:"Партнёры, агенты и продажи",deals:"Договоры и индивидуальные графики платежей",payments:"Ожидаемые суммы и неоплаченные остатки",receipts:"Денежные поступления, зачёты и прощение долга",stages:"Отдельный график для каждого блока",transfers:"Перевложения между проектами и юнитами","clients-platform":"Карточки клиентов, сделки и оплаты",discrepancies:"Сравнение источников и проверка противоречий",audit:"Кто, когда и что изменил",team:"Рабочее пространство и права участников"},aI=e=>({"Резерв под перевложение":"Бронь под перевложение","Резерв":"Залоги и особые условия","Резерв владельцев":"Юниты владельцев компании"})[String(e)]||String(e||"Не определён");function aY({value:e,onChange:a,items:t,label:s}){return(0,n.jsxs)(eZ,{value:e||"__none",onValueChange:e=>a("__none"===e?"":e),children:[(0,n.jsx)(eW,{"aria-label":s,className:"w-full",children:(0,n.jsx)(eH,{placeholder:"Выберите"})}),(0,n.jsxs)(eG,{children:[(0,n.jsx)(eQ,{value:"__none",children:"Выберите"}),t.map(e=>(0,n.jsx)(eQ,{value:e.value,children:e.label},e.value))]})]})}/* Read-only whole-hotel agreement presentation. No network, ledger writes, or forecast integration. */
function wholeHotelAgreementRows(rows){return rows.filter(r=>r.kind==="agreement"&&r.data&&Array.isArray(r.data.allocations)&&Array.isArray(r.data.schedule))}
function wholeHotelUnitAgreement(rows,unit){if(!unit||unit.kind!=="unit"||unit.data.inventoryStatus==="Не существует")return null;const matches=wholeHotelAgreementRows(rows).filter(r=>r.data.project===effectiveUnitProject(rows,unit)?.id&&r.data.allocations.some(a=>a.unit===unit.id));if(matches.length!==1)return null;const agreement=matches[0],allocation=agreement.data.allocations.find(a=>a.unit===unit.id);return Number.isFinite(Number(allocation.price))?{agreement,allocation}:null}
function WholeHotelAgreementPanel({agreement,rows,unit,searchPreview=false}){
 const ledger=financierLedger(rows);
 const d=agreement.data,settlement=d.settlementReview,money=value=>g(Number(value))+" USD";
 const client=rows.find(row=>row.kind==="client"&&row.id===d.client)?.data.name||"—";
 const allocation=unit?d.allocations.find(item=>item.unit===unit.id):null;
 const verified=Number.isFinite(d.actualCash)&&Number.isFinite(d.actualCredit)&&Number.isFinite(d.remaining);
 const paragraph=(label,amount)=>n.jsxs("p",{children:[label,n.jsx("strong",{children:money(amount)})]});
 const creditSources=settlement&&Number.isFinite(settlement.verifiedGreenVillageCreditUSD)&&Number.isFinite(settlement.verifiedPandawaDreamCreditUSD);
 return n.jsxs("section",{className:"unit-budget",style:{margin:"12px 0"},"aria-label":"Общий договор апарт-отеля",children:[
  n.jsxs("h3",{children:["Общий договор апарт-отеля · ",client]}),
  n.jsxs("p",{children:[d.contractNumber," · ",russianCount(d.allocations.length,"апартамент","апартамента","апартаментов")]}),
  allocation&&paragraph("Цена этих апартаментов по общему договору: ",allocation.price),
  paragraph("Общая цена договора: ",d.price),
  n.jsx("p",{className:"uw-note",children:d.signatureState==="Подписан"?"Документ подписан":"Подпись предоставленного документа не подтверждена. Продажа подтверждена пользователем."}),
  verified?n.jsxs(n.Fragment,{children:[
   paragraph("Подтверждено деньгами: ",d.actualCash),
   paragraph("Зачтено из других проектов: ",d.actualCredit),
   creditSources&&n.jsx("p",{className:"uw-note",children:"Green Village · "+money(settlement.verifiedGreenVillageCreditUSD)+" · Pandawa Dream · "+money(settlement.verifiedPandawaDreamCreditUSD)}),
   Number.isFinite(settlement?.verifiedFundSettlementUSD)&&paragraph("Учтено по договору как комиссия за обратный выкуп: ",settlement.verifiedFundSettlementUSD),
   paragraph("Осталось получить по общему договору: ",d.remaining),
   Number.isFinite(settlement?.verifiedStageRemainingUSD)&&paragraph("Из них по этапам: ",settlement.verifiedStageRemainingUSD),
   settlement?.plannedCalendarDate&&n.jsx("p",{className:"uw-note",children:"Срок по договору для "+money(settlement.verifiedCalendarRemainingUSD)+" — "+constructionDateText(settlement.signedCalendarDate)+". Плановая дата Финансиста — "+constructionDateText(settlement.plannedCalendarDate)+"."}),
   n.jsx(ProjectFinanceUpdated,{date:settlement?.asOfDate})
  ]}):n.jsx("p",{className:"uw-note",children:"Оплата, сумма зачёта и остаток по договору уточняются."}),
  ledger&&!searchPreview&&n.jsx(FinancierUnitLedger,{ledger,entry:ledger.agreements.get(agreement.id),title:"Общий договор · по Финансисту"}),
  searchPreview?n.jsx(ClientSearchPayments,{schedule:d.schedule,finance:ledger?.agreements.get(agreement.id),ledger}):n.jsxs("details",{children:[
   n.jsxs("summary",{children:["График общего договора · ",russianCount(d.schedule.length,"платёж","платежа","платежей")]}),
   n.jsx("p",{className:"uw-note",children:"Сроки взносов по этапам отсчитываются с получения письменного уведомления."}),
   n.jsx("div",{style:{overflowX:"auto"},children:n.jsxs("table",{children:[
    n.jsx("thead",{children:n.jsxs("tr",{children:[
     n.jsx("th",{children:"Срок по договору"}),n.jsx("th",{children:"Сумма"}),verified&&n.jsx("th",{children:"Осталось получить"})
    ]})}),
    n.jsx("tbody",{children:d.schedule.map(point=>n.jsxs("tr",{children:[
     n.jsxs("td",{children:[
      point.rule==="Дата"?(point.dueDate?constructionDateText(point.dueDate):"Срок не указан"):"Этап "+point.stageNumber+": "+point.noticeDays+" календарных дней с получения письменного уведомления",
      point.terms?n.jsx("small",{style:{display:"block",fontSize:12,lineHeight:1.4,whiteSpace:"normal"},children:point.terms}):null
     ]}),
     n.jsx("td",{children:money(point.amount)}),
     verified&&n.jsx("td",{children:Number.isFinite(point.verifiedRemainingUSD)?money(point.verifiedRemainingUSD):"Уточняется"})
    ]},point.key))})
   ]})})
  ]})
 ]});
}
function WholeHotelProjectAgreements({project,rows}){
 const contracts=wholeHotelAgreementRows(rows).filter(r=>r.data.project===project.id);
 return contracts.length?n.jsx("div",{"data-whole-hotel-agreements":true,children:contracts.map(agreement=>n.jsxs("details",{
  className:"project-agreement-details",children:[
   n.jsx("summary",{children:"Общий договор апартаментов"}),
   n.jsx(WholeHotelAgreementPanel,{agreement,rows})
  ]
 },agreement.id))}):null;
}

const unitCardScales=[100,75,50];
const unitCardScaleKey="portfolio-v2-unit-card-scale";
function readUnitCardScale(){
 try{
  const value=Number(localStorage.getItem(unitCardScaleKey));
  if(value===25)return 50;
  return unitCardScales.includes(value)?value:100;
 }catch{return 100;}
}
function UnitCardViewHeader({scaleControl,children}){
 return n.jsxs("div",{className:"unit-card-view-header",children:[n.jsxs(ar,{children}),scaleControl]});
}
function UnitCardScaleControl({value,onChange}){
 return n.jsxs("div",{className:"unit-card-scale",children:[
  n.jsx("span",{children:"Масштаб карточек"}),
  n.jsx("div",{className:"unit-card-scale-options",role:"group","aria-label":"Масштаб карточек",children:unitCardScales.map(percent=>
   n.jsx("button",{type:"button","aria-pressed":value===percent,onClick:()=>onChange(percent),children:percent+"%"},percent))
  })
 ]});
}
function aB(){
 const [searchClientDeal,setSearchClientDeal]=C.useState("");
 const [unitCardScale,setUnitCardScale]=C.useState(100);
 C.useEffect(()=>{setUnitCardScale(readUnitCardScale())},[]);
 function changeUnitCardScale(value){
  setUnitCardScale(value);
  try{localStorage.setItem(unitCardScaleKey,String(value))}catch{}
 }
 const scaleControl=n.jsx(UnitCardScaleControl,{value:unitCardScale,onChange:changeUnitCardScale});
 let[e,a]=(0,C.useState)(""),[t,i]=(0,C.useState)(""),[l,r]=(0,C.useState)(null),[d,c]=(0,C.useState)("agency"),[o,u]=(0,C.useState)(""),[m,h]=(0,C.useState)(""),[p,v]=(0,C.useState)(()=>new Set),[A,U]=(0,C.useState)("overview"),[z,T]=(0,C.useState)([]),[$,_]=(0,C.useState)([]),[M,L]=(0,C.useState)(!0),[R,E]=(0,C.useState)(""),[J,Z]=(0,C.useState)(!1),[G,ee]=(0,C.useState)("Локальная версия"),[paymentPlanRole,setPaymentPlanRole]=C.useState(""),et="agencies"===A?d:aE[A],[es,ei]=(0,C.useState)(""),[el,ec]=(0,C.useState)(""),[ef,ey]=(0,C.useState)(""),[ev,eN]=(0,C.useState)(null),[eA,eU]=(0,C.useState)(null),[ez,eT]=(0,C.useState)({}),[e$,e_]=(0,C.useState)(!1),[eM,eq]=(0,C.useState)(""),[eJ,eV]=(0,C.useState)("list"),eX=(0,C.useCallback)(async()=>{L(!0);try{let e=await (0,H.St)("/api/workspace"),a=await e.json();if(!e.ok)throw Z(!!a.signin||e.status===401),Error(e.status===503?"Сервер рабочей базы временно недоступен (503). Автоматические попытки подключения не помогли. Попробуйте позже.":(a.error||"Не удалось загрузить рабочую базу")+" ("+e.status+")");if(!Array.isArray(a.rows)||!a.user)throw Error("Сервер вернул неполные данные. Повторите загрузку.");return T(a.rows),_(a.events),ee(a.user.name),setPaymentPlanRole(a.user.role||""),Z(!1),E(""),a.rows}catch(e){return E(e instanceof Error?e.message:"Ошибка загрузки"),null}finally{L(!1)}},[]);function applyManualReviewRecord(saved){
 T(current=>current.map(row=>row.id===saved.id&&row.version<=saved.version?{...row,...saved}:row));
}
function applyPaymentPlanComment(saved){
 T(current=>current.map(row=>row.id===saved.id&&row.version<=saved.version?{
  ...row,version:saved.version,data:{...row.data,annotations:{...row.data.annotations,[saved.key]:saved.comment}}
 }:row));
}
async function refreshBudgetRows(){try{let response=await (0,H.St)("/api/workspace"),result=await response.json();if(!response.ok||!Array.isArray(result.rows))return null;T(result.rows);_(result.events);return result.rows}catch{return null}}function eZ(e){
 const hash=workspaceSectionHashes[e]||"";
 if(window.location.hash!==hash&&(hash||Object.values(workspaceSectionHashes).includes(window.location.hash))){
  window.history.replaceState(window.history.state,"",window.location.pathname+window.location.search+hash);
 }
 U(e),u(""),h(""),ec(""),ei(""),ey(""),eN(null)
}
function renderUnitTile(unit,options={}){
 return n.jsx(PortfolioUnitTile,{
  title:unitCardHeading(unit),description:[unit.data.type,livingAreaDisplay(unit)].filter(Boolean).join(" · "),
  statusClass:az(unitDisplayStatus(unit)),statusLabel:aT(unitDisplayStatus(unit)),price:a_(unit),onOpen:()=>eN(unit),...options
 },unit.id);
}
function renderClientUnitSearch(){
 return n.jsx(ClientUnitSearch,{rows:z,renderTile:renderUnitTile,focusInput:A==="unit-search",query:es,onQuery:ei,onOpen:(unit,deal)=>{
  if(!deal){eN(unit);return}
  eN(null);
  setSearchClientDeal(deal.id);
  i(unit.id);
 }});
}
function renderWorkspaceNavItem([section,label,Icon]){
 const counts=section==="discrepancies"?workspaceDiscrepancyCounts(e1("discrepancy")):null;
 const unresolved=counts?.open||0;
 const demo=section==="stage-payments"||section==="clients-platform";
 return n.jsx(eB,{children:n.jsxs(eO,{
  isActive:A===section,className:demo?"demo-workspace-nav":undefined,onClick:()=>eZ(section),children:[
   n.jsx(Icon,{}),demo?n.jsxs("span",{className:"demo-nav-label",children:[label.replace(/ \(демо-версия\)$/,""),n.jsx("small",{className:"demo-nav-caption",children:" (демо-версия)"})]}):n.jsx("span",{children:label}),
   unresolved>0&&n.jsx("span",{className:"discrepancy-count",title:workspaceDiscrepancyCountLabel(counts),"aria-label":workspaceDiscrepancyCountLabel(counts),children:unresolved})
  ]
 })},section);
}
function eH(e,a,t={}){if(R||M){ap.oR.error("Сначала обновите подключение к рабочей базе.");return}if("unit"===e&&a){eN(null),setSearchClientDeal(""),i(a.id);return}eq(""),eT(a?{...ay(e),...a.data}:{...ay(e),...t,..."unit"===e&&t.block?{project:eW(t.block)?.data.project||""}:{}}),eU({kind:e,row:a})}(0,C.useEffect)(()=>{eX()},[eX]),(0,C.useEffect)(()=>{
 const openSection=()=>{const route=Object.keys(workspaceSectionHashes).find(section=>workspaceSectionHashes[section]===window.location.hash);if(route)eZ(route)};
 openSection();
 window.addEventListener("hashchange",openSection);
 return()=>window.removeEventListener("hashchange",openSection);
},[]),(0,C.useEffect)(()=>{let e=document.modelContext;if(!e)return;let a=new AbortController;return Promise.resolve(e.registerTool({name:"open_portfolio_section",description:"Open a section of Portfolio 2.0 without modifying records.",inputSchema:{type:"object",properties:{section:{type:"string",enum:aR.map(e=>e[0])}},required:["section"],additionalProperties:!1},annotations:{readOnlyHint:!0},execute:e=>{let a=e?.section;if(!aR.some(e=>e[0]===a))throw Error("Unknown section");return U(a),ei(""),ec(""),ey(""),eN(null),{section:a}}},{signal:a.signal})).catch(()=>{}),()=>a.abort()},[]);let snapshotIndex=portfolioSnapshotIndex(z),eW=e=>snapshotIndex.byId.get(e),eG=e=>String(eW(e)?.data.name||"—");function eQ(e){if("discrepancy"===e.kind){let a=eW(e.data.entityId);return a?eQ(a):""}if("project"===e.kind)return e.id;if("block"===e.kind||"historicalUnit"===e.kind)return String(e.data.project);if("unit"===e.kind&&!e.data.block)return String(e.data.project||"");if("unit"===e.kind||"stage"===e.kind){let a=eW(e.data.block);return a?eQ(a):""}if("deal"===e.kind){let a=eW(e.data.unit);return a?eQ(a):""}if("payment"===e.kind){let a=eW(e.data.deal);return a?eQ(a):""}if("receipt"===e.kind){let a=eW(e.data.payment);return a?eQ(a):""}return""}function e0(e){return"block"===e.kind?`${eG(e.data.project)} / ${e.data.name}`:"unit"===e.kind?`${eG(eQ(e))}${e.data.block?" / "+eG(e.data.block):""} / ${e.data.name}`:"stage"===e.kind?`${eG(e.data.block)} \xb7 ${e.data.number}. ${e.data.name}`:String(e.data.name)}let e1=e=>(snapshotIndex.byKind.get(e)||[]).slice();function ae(e){let a={"Первая линия":1,"Вторая линия":2,"Третья линия":3,"U Villas 1":1,"U Villas 2":2};return e1("project").find(a=>a.id===e)?.data.name==="Pandawa Dream"&&Object.assign(a,{"Блок A":1,"Блок B":2,"Блок C":3,"Блок D":4,"Блок E":5,"Новые виллы":6,[pandawaDreamVillage.name]:6}),e1("block").filter(a=>a.data.project===e).sort((e,t)=>(a[String(e.data.name)]??99)-(a[String(t.data.name)]??99))}let as=e=>("deal"!==e.kind||(!o||e.data.agency===o)&&(!m||e.data.agent===m))&&(!el||eQ(e)===el)&&(!ef||e.data.status===ef)&&(!es||[e0(e),...Object.values(e.data),eG(e.data.agency),eG(e.data.agent),eG(e.data.client),eG(e.data.unit),eG(e.data.deal),eW(e.data.entityId)?e0(eW(e.data.entityId)):""].join(" ").toLowerCase().includes(es.toLowerCase())),al=e1("payment").filter(as),ao=e=>e.reduce((e,a)=>e+Math.round(100*y(z,a)),0)/100,au=al.filter(e=>av(eW(e.data.deal))&&eW(e.data.deal)?.data.status==="Действует"&&y(z,e)>0),am=au.filter(e=>!j.includes(String(e.data.status))),ah=au.filter(e=>j.includes(String(e.data.status)));async function aj(e){if(e.preventDefault(),eA){e_(!0),eq("");try{let e=await (0,H.St)("/api/workspace",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({kind:eA.kind,id:eA.row?.id,version:eA.row?.version,data:eA.kind==="stage"?stageSaveData(ez):ez})}),a=await e.json();if(!e.ok)throw Error(a.error);eU(null);let t=await eX();ev&&t&&eN(t.find(e=>e.id===ev.id)||null),ap.oR.success("Изменения сохранены")}catch(e){eq(e instanceof Error?e.message:"Не удалось сохранить")}finally{e_(!1)}}}function ag(e,a){return(0,n.jsxs)(e7,{className:"empty",children:[(0,n.jsxs)(e8,{children:[(0,n.jsx)(aa,{variant:"icon",children:(0,n.jsx)(eo.A,{})}),(0,n.jsx)(at,{children:a}),(0,n.jsx)(an,{children:"Добавьте первую запись. Её можно будет открыть и отредактировать."})]}),(0,n.jsxs)(F,{onClick:()=>eH(e),children:[(0,n.jsx)(eu.A,{}),"Добавить: ",x[e].toLowerCase()]})]})}function ab(e){return(0,n.jsx)("span",{className:"badge "+(j.includes(String(e))?"red":["Подтверждено","Свободен","Действует","Перевложены в новый Green Village"].includes(String(e))?"green":""),children:aI(e)})}let aw=e=>"Достроено"===e.data.constructionStatus||"block"===e.kind&&eW(e.data.project)?.data.constructionStatus==="Достроено",aS=e=>av(e)&&["Действует","Завершена"].includes(String(e.data.status)),aC=e=>e.filter(aS).reduce((e,a)=>e+Math.round(100*Number(a.data.price)),0)/100,aD=new Map;for(let e of z){if("deal"!==e.kind||!aS(e))continue;let a=String(e.data[d]||""),t=aD.get(a)||{count:0,amount:0};t.count++,t.amount+=Math.round(100*Number(e.data.price)),aD.set(a,t)}function aA(e,a){return e.length?(0,n.jsxs)(e2,{children:[(0,n.jsx)(e5,{children:(0,n.jsxs)(e4,{children:[(0,n.jsx)(e6,{children:x[a]}),(0,n.jsx)(e6,{children:"client"===a?"Контакты":"payment"===a?"Сделка / месяц":"Связь"}),(0,n.jsx)(e6,{children:"client"===a?"Ответственный":"Статус"}),(0,n.jsx)(e6,{className:"text-right",children:"client"===a?"Сделок":"payment"===a?"Остаток, USD":"unit"===a?"Цена продажи":"Сумма, USD"}),(0,n.jsx)(e6,{})]})}),(0,n.jsx)(e3,{children:e.map(e=>(0,n.jsxs)(e4,{children:[(0,n.jsxs)(e9,{children:[(0,n.jsx)("button",{className:"record-link",onClick:()=>eN(e),children:e.data.name}),("payment"===e.kind||"receipt"===e.kind)&&"Не указан"!==S("payment"===e.kind?e:eW(e.data.payment))&&(0,n.jsx)("small",{children:S("payment"===e.kind?e:eW(e.data.payment))}),(0,n.jsx)("small",{children:"unit"===e.kind?`${e.data.type} \xb7 ${livingAreaDisplay(e)}`:"receipt"===e.kind?String(e.data.date):""})]}),(0,n.jsx)(e9,{children:"client"===a?(0,n.jsxs)(n.Fragment,{children:[e.data.phone||"—",(0,n.jsx)("small",{children:e.data.email})]}):"payment"===a?(0,n.jsxs)(n.Fragment,{children:[eG(e.data.deal),(0,n.jsx)("small",{children:w(N(z,e))})]}):"deal"===a?(0,n.jsxs)(n.Fragment,{children:[eG(e.data.client),(0,n.jsx)("small",{children:eG(e.data.unit)}),(0,n.jsxs)("small",{children:[eG(e.data.agency)," \xb7 ",eG(e.data.agent)]})]}):"unit"===a?eG(e.data.block||e.data.project):"receipt"===a?(0,n.jsxs)(n.Fragment,{children:[eG(e.data.payment),(0,n.jsx)("small",{children:e.data.method||"Деньги"})]}):"transfer"===a?`${eG(e.data.from)} → ${eG(e.data.to)}`:"—"}),(0,n.jsx)(e9,{children:"client"===a?e.data.manager||"—":ab(a==="payment"?paymentDisplayStatus(z,e):a==="unit"?aI(unitDisplayStatus(e)):e.data.status)}),(0,n.jsx)(e9,{className:"text-right tabular-nums",children:"client"===a?e1("deal").filter(a=>a.data.client===e.id).length:"unit"===a?a$(e):g("payment"===a?y(z,e):e.kind==="receipt"?budgetAmount(e):Number(e.data.price??e.data.amount??0))}),(0,n.jsx)(e9,{children:(0,n.jsx)(F,{variant:"ghost",size:"icon","aria-label":`Редактировать ${e.data.name}`,onClick:()=>eH(a,e),children:(0,n.jsx)(D.A,{size:16})})})]},e.id))})]}):ag(a,es||el||ef?"Ничего не найдено":"Записей пока нет")}let az=e=>({Свободен:"available",Бронь:"booked","Предварительная бронь":"booked",Продан:"sold",Перепродажа:"resale",Резерв:"reserved","Резерв под перевложение":"transfer-reserved","Резерв владельцев":"owner-reserved"})[String(e)]||"unknown",aT=portfolioUnitStatusLabel;const spatialUnitLayout={"5a66007f-f819-49ba-a40d-e5c2d23be76e":[1,1,"2",5],"ef0e153d-e742-4080-a414-a5f48fd7ec98":[2,1,"2",5],"052495ee-261b-4d98-aadf-636a8dd22407":[3,1,"2",5],"d1d39c73-a92e-4140-9170-dc9c3fa5e154":[4,1,"2",5],"cd35a2e8-5fa3-4554-8549-19cdc68d525a":[1,2,"2",5],"c8319080-aafa-4f5c-bfc2-69eb4e6ccbae":[1,3,"2",5],"aee1e0bc-3cd7-486a-bd4e-9451af20fbdf":[2,3,"2",5],"b5d1efa2-374b-4502-a03a-b21400b86a91":[3,3,"2",5],"914a8fba-07e6-4456-ad9d-5f54bea377aa":[4,3,"2",5],"b9ab520c-db1e-416c-bec9-e623e701bb38":[5,3,"2",5],"049223d4-ecac-40fc-a0f2-a650ea4a72c0":[1,1,"2",5],"b36605ee-3df3-4440-880f-4f81a8768e2f":[2,1,"2",5],"81b4fd91-a486-436a-86ce-5b519df99053":[3,1,"2",5],"68873bd8-40e5-4352-80da-876a9ea5ac3a":[4,1,"2",5],"a45e1f7b-b286-435e-b3b8-224dde39f03d":[5,1,"2",5],"fd05eabc-b545-429d-834b-b5ae3bac3f7e":[1,1,"2",6],"9c1c03f5-cbbc-4336-8600-d659962d397b":[2,1,"2",6],"fe3fc43f-8909-49b3-a16e-400d04d9b6e1":[3,1,"2",6],"5523089d-2ea4-4652-9a15-d7eac20605e3":[4,1,"2",6],"ae9573db-751f-44f9-8c56-dc4f555519d1":[5,1,"2",6],"f17b8b55-bc14-497f-9bad-d504646070c1":[6,1,"2",6],"9cd6e8bd-6988-45d5-8ed3-981b46766c2f":[1,1,"2",7],"0e8b457e-cbfe-496f-a546-310fd7e992a4":[2,1,"2",7],"61c42b37-772e-4e99-87e7-fe9d46d0acbc":[3,1,"2",7],"4bf1f496-f60a-4ce8-808d-32bf966a56ac":[4,1,"2",7],"5ca021ff-7f68-44cb-bf04-0abc8ddf3137":[5,1,"2",7],"833916c5-2717-4068-b4b0-303958496f23":[6,1,"2",7],"f30ec0f7-ee25-4b32-90d4-4d025a65a378":[7,1,"2",7],"80ff889d-0222-4051-8f84-9a874c24203c":[1,1,"1",21],"2dcba6a3-f6c4-4b31-8e18-04040c7ab612":[3,1,"1",21],"dd5ffe76-fcdd-4bc5-aeb6-4f49f3381e24":[4,1,"1",21],"f979c885-b772-4a80-af48-ef93b61e3eb8":[5,1,"1",21],"5d456f0d-1d87-44f4-ba1f-307c4510cff4":[6,1,"1",21],"20dd7c82-535d-437c-8039-99091324987b":[7,1,"1",21],"97fa577f-937f-4943-a821-f4159c82508b":[8,1,"1",21],"ed5aef54-7e68-4b2c-9e3b-b6421c5dd5a1":[9,1,"1",21],"35f52117-f968-4dff-a48e-1d6a17208149":[10,1,"1",21],"b982576e-1346-442f-9261-b6be315bc562":[1,2,"1",21],"25860e40-7e92-4b8f-a27d-1cbbaa8890ea":[12,2,"1",21],"63a2ff85-eda2-4cf3-974d-35295e0ecde0":[13,2,"1",21],"1dc93a92-8876-4e23-a0d3-569cc2f9c72a":[14,2,"1",21],"14805afc-c076-42bd-b64d-79f1598bfdd5":[15,2,"1",21],"66b276ac-2c61-4a13-b025-4e2a525db87a":[16,2,"1",21],"9aa8e4ea-246b-47e1-8f97-8b3ea5c1d9da":[17,2,"1",21],"3d5db987-17bb-4e62-b5d2-a7334ff679bf":[18,2,"1",21],"c3dccc53-8fb2-40cf-bb67-a0ae317fd03e":[19,2,"1",21],"961b3ad2-1700-45fa-8b9f-9f160b36f64b":[1,3,"1",21],"e18a66b9-1b4f-4336-8e8f-e47f0bb9adb8":[1,4,"1",21],"c7a6bf8a-3e3c-4b7f-854c-fd752a08f3db":[1,5,"1",21],"975d3b1c-63b6-48ed-a082-52bfdcdcbe53":[2,6,"1",21],"84d3460b-84c4-497a-b88a-dd950c827dfa":[3,6,"1",21],"44a5068b-cd1a-4266-b6b3-f7a200a9b44e":[4,6,"1",21],"0ee93a0a-ba7a-4456-a29a-f65ee22d5627":[5,6,"1",21],"375e7d7e-8dda-4163-a59a-c415fb4cc4a5":[6,6,"1",21],"1a183327-2fcb-4e0e-86a9-f743ecd8bf9a":[7,6,"1",21],"43545adb-29e4-45f1-a008-bd73b34d7f68":[8,6,"1",21],"2743c2a1-57bf-49e7-9d39-d8f172792a42":[9,6,"1",21],"eb3b07d2-2e50-4c37-a9bb-78624229f6dd":[10,6,"1",21],"065021b8-48ab-4b40-9091-2e7339582a3c":[11,6,"1",21],"dc4cdece-c513-4725-b15f-9c4edf3949e0":[12,6,"1",21],"1a0676f1-1c20-4d97-af7c-5bd7298c3fb5":[13,6,"1",21],"5b1cdc90-21cc-4c32-b029-b6d6fd44f9e9":[14,6,"1",21],"1cf21b72-175c-40f9-b81a-ac719d57c3da":[15,6,"1",21],"190f318d-3159-4598-8bcb-52cdf05e5c89":[16,6,"1",21],"fe1d792f-9f24-4c69-bc22-6a2fa8d89e90":[17,6,"1",21],"107f70c8-6a9c-4125-b777-c10f211d106c":[18,6,"1",21],"6ab50fe2-8c7b-4f18-8aae-4f5bd63e4d91":[19,6,"1",21],"0925a5f1-ec9e-4818-a8d0-b64751e7fb72":[20,6,"1",21],"1f866bda-87a1-4f49-a6db-f0c1c3767abd":[21,6,"1",21],"eb503b3d-bea0-4201-beb6-fc5bb45ecbf0":[1,1,"",2],"57b09b2d-b35b-41fb-98c2-e0734c334816":[2,1,"",2],"a7bb1499-9f0e-44b0-bf5e-c34ece1d5a3a":[1,2,"",2],"9907124d-816c-4b69-a68a-6d919afbd23a":[2,2,"",2],"e3b7f1ba-1332-4c34-bd09-7c12415af2cd":[1,3,"",2],"59c5eb15-fc11-485f-961e-44d99951dd5c":[2,3,"",2],"9407f76f-da4c-4f4b-b408-695be7ec16d8":[1,4,"",2],"44d1cf53-1b26-40ce-b9d6-4eed659401b8":[2,4,"",2],"ca05c964-ac20-456b-b2bf-cc1a97eb46c0":[1,5,"",2],"7fb5d6b3-f1f0-43bd-aec6-b43167a72e1d":[2,5,"",2],"775ee523-cb63-4525-8b37-be38c6f9ff7a":[1,6,"",2],"3ea0913d-172a-4693-8236-c80972fa1f89":[2,6,"",2],"e05d2539-72bd-43b6-a925-dd9df3dbadff":[1,7,"",2],"51e1c1cc-ed15-4c9b-8f41-2c9b6d076565":[2,7,"",2],"e55c4f48-fc32-469a-b39f-01c8c5ef905e":[1,8,"",2],"c3fa45d9-cc29-496b-b60c-603355f2e046":[2,8,"",2],"339bc4cc-8b85-4d65-bfe4-c60331420449":[1,9,"",2],"a018f1bd-3d3d-4674-ba86-4120fa95b6ff":[2,9,"",2],"f8e280e2-9979-4904-ac11-7ede868d9846":[1,10,"",2],"ee5e6253-dcdc-4dec-afc9-73f1e7b59013":[2,10,"",2],"b4d21d39-77b8-4f3c-a693-1ab2a31ec1db":[1,11,"",2],"c79c55f3-2a6b-4e14-bd95-424d6b4c90a1":[2,11,"",2],"ead29c58-259a-4be1-abd1-d1a70412f88c":[2,12,"",2],"514787c6-0547-433e-9584-38a75d2995bd":[2,13,"",2],"d7048668-9564-4b50-b23e-bd8bf5d14907":[1,1,"",8],"c65d0d67-212b-4df7-96ee-1da31ad6fd80":[2,1,"",8],"13b77532-0f0f-438a-873f-64ca45dabd0b":[3,1,"",8],"f0a74fe5-419d-4ada-b9fa-e8f19a503aa7":[4,1,"",8],"c9f7dcf8-6539-45d0-bd6d-99d95a5523d8":[5,1,"",8],"ea0bf94f-2397-405f-b4d3-5db9840f73a6":[6,1,"",8],"f38326dc-dea6-4749-be10-c72202b17104":[7,1,"",8],"46f10fa4-cdd3-41b5-8f69-df69e5254179":[8,1,"",8],"c19b1c2b-0e2c-426b-929f-8b8fcb34f294":[1,2,"",8],"5ba75b15-7038-49b8-b240-1c6a097f3520":[2,2,"",8],"43c7e075-fdeb-4afa-85d5-db23b42a130a":[3,2,"",8],"8de0fabb-a4e2-48a0-ac92-7334a8b2f8eb":[4,2,"",8],"4890bb80-b680-4168-a8e4-2303660e264f":[5,2,"",8],"eec1ad18-1263-4c25-99b9-dd6de8783174":[6,2,"",8],"b8951556-3915-4bac-bbef-3077fa9d5470":[7,2,"",8],"f73bf4f3-47d8-4edf-9006-3b0558605f9a":[8,2,"",8],"0085baf5-92c2-420e-8e57-f45770a1b68f":[4,2,"3",8],"00a3d17e-2681-4ce2-851c-25b245f75c7c":[1,3,"",2],"012a92c9-8b67-4fc4-818a-02b5ebb1793d":[2,7,"4",2],"0180c374-7e8c-4ad2-8834-137589ce6aeb":[3,1,"1",9],"01ff4e77-e623-4821-b7e6-b4ad28cb87f5":[1,4,"1",2],"021b43e7-e56a-4ab1-bf0d-c0590a84d1eb":[3,2,"",12],"024aeaa2-effd-42d0-934e-a5adaef73ba9":[2,7,"3",2],"03a04ae0-1bf0-4eef-a633-ec8e31be5732":[3,12,"3",3],"04779934-4ee3-4c60-affd-bae1583119a1":[10,5,"3",10],"051d4de3-03cf-4146-a173-6fdf2ca74138":[5,1,"",12],"053a11e5-fb87-43ca-8a2b-1021e7fd502a":[3,3,"",14],"05a59f26-6e0c-496e-823f-3b63ebe3e0c1":[2,2,"4",2],"068599d6-1ec4-4106-8ddc-58e311c3922a":[1,3,"4",3],"06934db6-5aac-4bfd-8f82-0397172afde7":[1,7,"4",2],"07dae8a6-25f7-4bc3-a7d4-8baabc9526ec":[9,1,"1",9],"0861e844-5742-49a9-bea7-e7d531c3d8c6":[1,3,"2",5],"094303c0-0b42-4c1e-8a66-2b5f4c12f03f":[2,3,"2",3],"097b0903-c65d-4ccb-b221-587d7d8a7c68":[1,9,"1",2],"097b799b-cc8f-426f-88f4-c00f219a26f6":[8,6,"",14],"0a09f566-671b-4baf-bd46-b51cf575e68c":[1,4,"3",2],"0a2d5b06-64a6-45ee-89ad-5a1106e4b654":[6,1,"",14],"0a5e036e-3699-48ef-aa20-59f5b006baef":[1,12,"2",3],"0ab79d34-86d6-4850-9bbf-01bf77af5309":[2,2,"2",13],"0aba7a30-84b8-4b49-b24e-d788c5f4ff71":[2,6,"",2],"0b84279d-ca8a-4521-b81b-8df71a2abc7d":[5,4,"1",12],"0ba37731-c46c-4b6b-ab41-eb719beea726":[9,2,"1",12],"0c2a69c7-b5f0-450d-bdce-f26b46140a0a":[5,3,"1",5],"0d97b251-d7a2-456d-bafb-96b20775cfbf":[3,9,"2",3],"0e8e978a-c584-4023-b588-6c0112f9a2ef":[3,2,"2",9],"0eca7a82-0841-4aa0-9b0a-7b06ee7353d3":[3,7,"3",3],"0f648b49-2cd7-4481-b87a-95cda480cb68":[2,8,"2",3],"0febf495-6e91-46ad-a91a-7305121340a7":[2,8,"1",10],"105a8a7c-b618-471b-aabd-9894db8ff2bf":[2,2,"",2],"10aaa331-9d8f-4b21-a5cb-d5a1d10f892b":[2,11,"3",10],"116a8e62-d942-4798-9538-d76bc591c68c":[3,18,"2",3],"1302c359-4720-410a-919a-f83b876d01bb":[4,2,"3",10],"132b4dbb-34d0-426d-b6e4-6a6296f245eb":[13,4,"",14],"13ec198b-d420-4f59-a727-cb999e96dbf8":[1,5,"3",2],"1767c64c-8a98-466b-bf06-8299f64b9fd2":[1,11,"2",3],"18a96274-7dd6-4161-8dab-53cf4cbb162b":[10,4,"",14],"1907dac6-1246-43e1-b18a-123f9708d5cf":[10,7,"1",10],"1959dbd0-08ac-43a1-9f9e-bbda0bd1413b":[1,1,"2",5],"19d6d3ec-7f3d-407c-b1e3-04bf488bb41a":[5,2,"4",5],"1be9b9a7-3079-4777-93b7-726140104783":[3,1,"3",5],"1c382dcd-9f2b-46a3-8709-132c4aa4d881":[1,2,"3",3],"1d267039-b510-41c9-98bb-d5cbc206f5f1":[3,18,"4",3],"1d9fc558-75bb-4451-ab28-eaad0937427f":[4,3,"2",5],"1e3cecb4-58d2-4287-b7c1-de73b2dc6a41":[5,10,"1",10],"1ec36c56-a67a-4901-b84d-d190e20a54ad":[2,4,"1",2],"1f1de28c-8a9a-4d44-8632-be14d8fe82f8":[2,1,"1",2],"1f2e93a7-f124-4ac5-87a3-f193fe78716d":[10,4,"",12],"1f50aba5-0dce-4f13-a532-1807f514e408":[1,10,"2",3],"1feb6594-06f9-4e95-a1b3-0ce408a87f5a":[1,14,"4",3],"202b8915-ac35-4331-90a9-d7e23929121f":[3,18,"3",3],"210d5a36-2d6f-43e3-a5a8-2b1d914a9693":[1,1,"",5],"2149ebcb-888e-4c1d-b60a-f5992672414b":[8,2,"3",8],"218868b2-8c4a-46ad-981b-3438e0cb0b6d":[6,1,"3",8],"231d042a-9ab5-4b68-a4ea-368000fd2ded":[3,1,"",5],"232509f9-907f-49c8-8898-3d37f8f15007":[4,1,"3",5],"24306018-118f-477c-94c0-83f088835380":[3,1,"2",14],"24e70c5b-af06-4bd7-9071-b57ead34eb4d":[1,7,"1",2],"250d7ef7-5a12-439c-b03b-07dc64e9f7c5":[10,4,"1",12],"25873c16-d6e4-47c9-bea9-6d2c219aa152":[2,12,"1",2],"25f735e2-f048-46e1-b29c-0513700a1c43":[1,3,"2",2],"265bf847-da33-4dd1-8103-ac43175aa01a":[3,4,"4",3],"26878d07-9207-4990-8731-08148b8d41a1":[3,6,"2",3],"27e2a64f-4578-4c7e-99ce-b54ef48e18a1":[1,2,"4",3],"27fd5a38-8910-4bd5-bb81-172931ab55e4":[2,1,"",5],"2806b8b0-47dc-4191-97e4-82b8e6bf05f1":[2,5,"3",2],"28cf6687-d8c4-4aa5-ace6-70759a1a3732":[2,2,"4",5],"28d94f76-7f72-42ca-a611-1af0ece6de7b":[3,1,"2",3],"298df49e-a105-4b84-ac8f-da84fe1564d2":[4,1,"2",5],"2a721065-2831-4d4d-85e9-219c996cce04":[11,1,"2",13],"2a93c162-22e5-4b86-9913-6035e11f01a2":[3,16,"4",3],"2ac7616e-0526-47da-a403-dd492a7c3466":[1,3,"3",2],"2b1ac88c-682a-4203-ba7d-2320de864fb1":[2,2,"4",3],"2b219c87-36ff-47f0-ae74-8c89d96e5fd6":[7,1,"2",14],"2bcca680-3295-4589-9833-09da245da885":[2,1,"1",9],"2c3f73b8-51a6-4f0e-a9f4-8649119fc0b9":[1,3,"2",2],"2cf727b1-d0eb-4ec1-9d94-fcc5e2396e30":[2,5,"3",3],"2d1965e6-220a-4aab-9ed5-45d6254219db":[1,1,"",3],"2d8d4d1a-2075-462b-9438-4ab3fea4dd99":[2,3,"",2],"2dc22485-6f0d-4fe3-bbc4-89eae7fbfa2d":[1,4,"4",3],"2dddb47e-9b2a-474b-b7a6-d6116ec3cff4":[5,2,"3",5],"2e07ba03-83b1-499e-9fcc-13db3482197a":[3,15,"4",3],"2ececd97-0c05-4ecb-9e16-d78aa397c60f":[3,7,"1",10],"2ee5d358-c2d0-4f63-97bf-b64ceeb8909e":[2,4,"2",3],"2ef1664b-6d0b-4ff5-8375-1226c1b7527a":[9,6,"",14],"2f1d37e7-32cf-4c6a-90e1-843fd1a6930f":[1,7,"",14],"3038f53f-8429-403c-bfc1-48d2a780885b":[6,2,"2",9],"30517fe5-23c6-4abc-a27e-401a0d097d80":[2,5,"3",3],"307bb659-7f21-468d-8e44-515820fe9b00":[6,2,"",14],"31206cea-5edc-4779-b380-47ec85b12135":[10,2,"3",10],"3121f448-dc31-4607-9045-38139fb8e884":[6,1,"2",13],"3184ffa8-4a50-4bc7-b10d-2544dc31fed0":[2,11,"1",2],"32158fec-e5f7-4426-9a71-1fb2040ae77a":[1,13,"3",10],"321f139b-4370-48d3-99bc-5f3f0d89a02f":[1,2,"",12],"32dfe01b-4a21-436c-a794-976b704a02a5":[2,3,"",14],"32fab7bc-0bec-476a-be23-6ae7145f1f6a":[1,6,"2",2],"331f1e46-9a51-449c-8bb2-2c4bf2f86a70":[2,1,"3",3],"3392d4ce-0443-4aa4-a632-528363d7c55f":[1,13,"4",3],"3394a049-9caf-41ca-bb1e-5dd07d543870":[4,2,"2",5],"33f01672-c61c-4478-ac86-a50c150fd73d":[11,2,"1",12],"343a2385-ac0d-49fe-9fcc-5128b69ab69c":[4,1,"1",12],"349ee5b9-c2ff-41ac-8095-4745265dadf0":[2,6,"3",3],"35055e85-a745-40a9-9c8e-9264a4b2ed0c":[5,1,"2",5],"3561af09-5a4b-4f32-a162-794eeb965906":[11,1,"2",14],"358b4e3f-c115-4636-ab68-bf485e1fc81a":[1,16,"4",3],"35cc5eec-5496-4a5b-96cb-1da103be31c9":[3,3,"4",3],"3643b008-ad37-4e55-90e2-4d1f3e1e7fcd":[5,2,"3",10],"36812c67-f982-4a26-941d-e066770d9f2f":[1,2,"1",2],"37211db8-e82d-462d-89ce-831861c435d4":[8,4,"1",12],"3730d1ef-7db6-4923-a966-84893f7307cd":[2,1,"4",3],"376cef00-154f-4cd0-961e-8c0b3638f122":[2,2,"3",8],"376d4e70-7824-4d9b-a0a5-0cbef8c31571":[5,2,"1",5],"3778c20d-95a4-4d23-8b31-d2f135d884d9":[3,6,"4",3],"382b4c37-5a8b-492f-8dce-527b8f2913b1":[1,4,"1",12],"3854538b-28d4-40a9-8589-7697671b2ec3":[7,2,"2",9],"38c5b226-fae9-4695-a668-0844dad25ca8":[3,10,"2",3],"3972d66a-090f-40d9-89bc-63d2cc8ca734":[2,4,"3",10],"39777b7c-30fc-40d6-9b36-a16af92a32ee":[14,5,"",14],"39939cca-1377-439e-b9b0-f9471514a6d2":[3,16,"3",3],"3a4e51b9-d6ea-43b9-97b2-aed243cd9b7b":[4,3,"3",5],"3a60e8c3-840a-4fe4-8394-3c5c8749e6f9":[1,16,"3",3],"3ab1befd-ce72-4310-abb7-fb15fdd5ee16":[1,4,"1",2],"3b233e5d-53af-40db-a384-d9e55842273b":[2,1,"3",10],"3b3e9d19-4787-4f86-ae48-938e20ab523d":[1,14,"3",3],"3be121d9-a3d8-4233-807f-5e401ac769b0":[4,3,"",12],"3c0fb360-1547-482e-a711-f36a1f168da3":[3,1,"3",3],"3d1e813f-1f7b-42ad-b0fe-05f417070632":[2,3,"",12],"3d76477c-33bc-4a4a-9af9-2501bf8d68aa":[8,1,"2",14],"3dbdfc89-6cfe-4341-96d7-1b5087aa7972":[2,8,"3",3],"3e5636cd-c06b-41f4-aea8-c31b54976ee7":[1,1,"3",8],"3e59fc9f-8ed8-4ca0-8c12-f81506c470c7":[3,7,"2",3],"3e89186e-cff9-4c3b-903c-35485bcd1831":[3,4,"3",3],"3e91a425-c476-45e8-af3c-9e0bb76ffcdd":[2,5,"4",3],"3ec919f8-e073-44d2-87ec-04fa55f2704c":[2,2,"2",3],"3f4130fe-8f57-4822-82ad-e6b2ae28721e":[6,7,"1",10],"3f899ba8-c78f-44c2-98be-a3b1c184f7d8":[3,10,"3",3],"3faa4ea1-93f6-4edf-b2d4-cdba0e559b9a":[10,2,"2",13],"403fe2c5-9876-4006-8bc7-fbb708b6eb8c":[1,1,"2",5],"40e89136-2c17-49a5-b6fb-0fd81860726e":[2,1,"2",5],"4106642c-4a64-4f13-86eb-55db302b25bd":[12,4,"",14],"42258a4c-e815-4b38-a1c1-5fa52b5acbc9":[2,1,"2",5],"42af215c-14a0-4c8b-b223-ea829cfc076e":[5,2,"2",5],"43c80438-c6c6-4110-ad9b-f660c4dbe69e":[5,1,"1",9],"4411ebf8-aabc-4cb9-a2c6-ac1646894b34":[1,2,"3",5],"456d73d9-d626-4be2-a85a-04733258a8f2":[1,1,"1",2],"4720f8e5-fbb3-433a-b3b2-070a3b61bb07":[6,2,"3",8],"4778e3ce-39b6-4d48-a5e3-f98fac856f69":[4,1,"",12],"47eaa440-eb4c-4c7c-aca4-d8e95f841b29":[12,1,"2",14],"4800952e-715b-4e56-87da-c66761c57304":[2,1,"2",13],"4887773b-7b82-499d-be00-3cba76c1a748":[2,17,"1",2],"490afdb1-cfa4-4696-968b-f521cbc1e93e":[1,1,"1",5],"4919ed1f-7470-4814-81bb-fa8ba7bef25a":[2,5,"1",10],"4952b0f7-f123-4efe-815f-3998d935436b":[1,15,"4",3],"4a5356e3-a84b-4922-9575-8405a0a6115c":[8,1,"2",13],"4ae2de63-9b6a-4769-9bf7-f60cdcbe761b":[1,3,"1",5],"4af2cbe5-ce0b-42cf-b977-4182b4a9d4b4":[4,4,"1",12],"4b178dd9-fdd9-4e43-a702-058803b6aacb":[1,10,"1",2],"4b2710be-829b-4b8f-ba80-fd12e43837cf":[3,1,"4",3],"4b9b0782-3345-4a69-ae4c-9ee899ee5e1b":[3,9,"4",3],"4bc03b94-b919-496d-9493-a15fd610af97":[1,5,"4",3],"4bea9592-2e05-49f4-accb-d447e884fe9d":[9,7,"1",10],"4c03fb21-ad55-476d-b3bd-c680bc936e8c":[6,2,"2",13],"4c53fb67-e884-4696-8990-06f3e4cb6459":[2,1,"",2],"4c8f37d6-b863-46d2-b0d7-83cde9c89af2":[1,8,"2",2],"4cc597e6-cff2-405a-98d3-86dafd9beb47":[9,4,"",14],"4df2ddcb-3e2e-4451-ad06-53527543c0d1":[1,11,"3",3],"4e3efe58-3808-4389-8b40-d88363034170":[12,1,"2",13],"4f832eb2-119e-4103-8ae4-6456c1d17f51":[1,14,"2",3],"5079476f-c3b0-4f17-8e99-3abfff71e36d":[2,5,"2",3],"50d13458-1a6b-4ad0-8ec9-efb27d0e893c":[6,3,"",12],"518ef8af-b7fb-44a2-b243-9993af42e00c":[1,1,"3",2],"5201ef96-85cb-47d2-acb1-fc55a2fad768":[2,1,"2",13],"529ccf8d-2057-4a03-856b-8c49a0fa19d9":[3,14,"2",3],"54228d64-d921-4a18-8ee8-702e63430910":[2,1,"2",14],"5504b61f-7ad0-445c-808e-8dc8aeb7ff5c":[3,3,"3",3],"550c2068-9118-4214-8b14-7cffaf0192cc":[8,7,"1",10],"55554f5f-9522-4f71-b7e4-81cb6ac5cfd4":[4,1,"2",13],"55bc4a7e-41e9-4611-8d86-4151864bb1d0":[1,4,"1",10],"56e2733d-6f34-4b4a-ab57-5cc0fb41efde":[13,2,"2",13],"570573ec-7400-442a-ade8-fdaed1a255f0":[9,1,"2",13],"573a381a-3287-4b2a-9dc3-4e233d13581b":[8,4,"",12],"57aef185-d4e6-4358-bbe7-5649365ad334":[4,2,"2",13],"57f367c1-4809-4c38-b06b-d627d8cca7e9":[1,17,"1",2],"58022f6d-7fa0-42fe-aaeb-79dff66c2c7d":[11,2,"2",13],"58806e80-42c5-4a37-892a-94dcec944333":[1,4,"2",2],"59044b89-dc83-4dd9-887c-fcb14cbff051":[2,5,"1",2],"59196353-78ed-434d-bd6e-6668c48281dc":[13,1,"2",14],"594a7805-4300-4f39-940a-28b37002c905":[4,3,"",14],"595c58c1-af70-42f2-955a-7689abe987c3":[12,4,"",12],"59a08493-6bc0-4511-9e6c-2e58ef7c1cbc":[1,6,"4",2],"5a5a4b94-163a-4876-914e-e8be974a5bcb":[3,4,"1",12],"5ac4b150-86a3-4f94-9387-527cf7a3161c":[8,10,"1",10],"5afc3a46-329f-44c6-9e54-632ca925acf0":[1,6,"",2],"5b4498d6-06a3-4315-b522-176ece96535b":[4,2,"2",9],"5bb27df6-73b3-42ed-b3df-9ba3497594dd":[11,6,"",14],"5c29f9c7-e636-4258-bbc9-9615a8c814e2":[2,7,"4",3],"5ca77403-4647-45d5-ae78-f13da234aec7":[7,2,"",12],"5de43946-c478-4e97-8013-1f9893602510":[7,2,"3",8],"5e4becf8-d732-4817-ab8e-ac38ea4a507e":[2,2,"3",2],"5ee0d8de-651c-45d8-ae64-42d3ae1c9ac7":[8,2,"3",10],"5f26a332-9b8f-4600-b7e2-a306cf6b2873":[7,1,"",12],"5f2cac4d-7189-4527-9ed9-466f7adf5bf1":[3,3,"1",5],"5f7645d4-9ec6-44a1-b129-8b982a260e2d":[2,3,"2",2],"6073476f-bbec-4f85-99ef-e9271173af38":[9,2,"3",10],"6152d99c-064a-45d2-b7f4-d278110eaf0b":[13,1,"2",13],"61aa40d1-a5bd-4694-98c6-0d4b036883d7":[7,7,"1",10],"61cb9d91-d3f2-4636-9288-bf83ef289fa1":[4,2,"3",5],"62170669-be47-447e-81a9-061d9b6acdde":[2,11,"1",10],"626bd5c1-0217-4839-b6f4-49de647d7e16":[7,6,"",14],"63102e77-003c-4dba-a664-20f591bef222":[1,17,"4",3],"6395717d-ff14-4299-b4ba-b22dd6dd66a2":[5,1,"4",5],"64772b8f-3a1b-45e7-88dc-d85375839c93":[2,10,"1",2],"652eaed3-868b-41ba-9e97-f7bda1fd7219":[1,4,"",2],"65acb16d-049d-41c5-b67f-59acc2a688d4":[7,4,"1",12],"65c9f842-bac6-45fc-ad72-07763ed8eda4":[3,5,"3",3],"66f02957-539d-4708-b95b-e9c3a981a697":[2,4,"",12],"6754830f-456a-4346-b7a7-e5b88ef11246":[1,3,"1",2],"677cb80c-8373-440c-8559-575f3c197af4":[2,3,"3",5],"67b46b8b-6880-4255-bb6c-dfd72c633ce1":[4,1,"",5],"6976565a-4f3a-4186-bb95-0ec5e53e4da4":[2,15,"1",2],"6a132392-4c7b-4f8a-ac5c-2a960ca841f9":[2,2,"1",2],"6a23cb24-33f6-4a75-86e9-5b7677e2aefd":[1,7,"3",2],"6a3d8342-e023-46e3-a3db-83956ac7dfc6":[1,18,"1",2],"6ad9ed68-ec3f-45f6-a2ab-4dfa89d05fc4":[1,5,"3",3],"6b74a875-8d72-491e-be41-31e1c825028a":[5,1,"2",9],"6dc56e30-9ab4-465a-9ad0-e82173beeaff":[2,5,"4",2],"6ded90cf-2d1d-4c66-89a0-6f980d68081e":[4,1,"1",9],"6e202a5f-5983-4fbc-a07d-82ab8b6bb990":[10,1,"2",13],"6eec3faa-6706-436a-a972-759323db635e":[2,3,"4",2],"6f05b878-af2a-44b3-b0ba-4a65a55a66fe":[4,5,"3",10],"6f9e65c3-9ed3-4bff-a982-34eec025f266":[2,7,"2",2],"70f77f7b-a682-44bc-8d7b-87dbc2e00fa7":[5,3,"",14],"713656f5-ef2c-4c1f-9a96-65ec857aff8d":[3,13,"3",3],"7169b461-a2e3-4871-a216-46469d62af20":[1,2,"4",2],"719a60bc-e216-4f37-b2c1-bd84f9bd561e":[3,3,"4",3],"71aeeacc-4cbf-4308-b126-42eb191a0429":[1,18,"3",3],"71f8c999-9ad7-449c-9fbf-e53eda1484fc":[8,3,"",12],"7213b05e-d4e1-474f-9141-4ae2a03ad65f":[2,4,"4",3],"72318d56-c632-44aa-b63c-2c21896d1354":[8,2,"2",13],"728dcff6-a358-499e-a1f3-a32f581ae1fa":[2,5,"1",2],"72b28a65-49ea-42ba-bab6-f0a73a95ce00":[9,2,"2",9],"736e4b91-2c0b-4972-8936-fd382cf16370":[3,2,"2",3],"75369a1c-f259-45a2-9761-61e507948b05":[2,2,"2",2],"7538e1f9-1bb5-4d4a-b2b2-b6bce27c2e7e":[3,1,"3",5],"76f238a2-5e78-4426-ba1f-97b513c6a5dd":[12,1,"2",13],"7726d7a3-f869-4376-b03b-a2e18f43f43a":[1,1,"4",2],"777a0b7a-d9f4-4783-8cc9-b7d91f937422":[2,7,"1",2],"786568f3-cde7-483d-a95d-411840b0773e":[2,14,"1",2],"7924fab8-3679-4c43-93b3-3145e59c8aaa":[9,10,"1",10],"795d35bb-56e6-4f37-bc50-54b23666e38a":[5,3,"3",5],"79fe2500-02b0-420f-b6c1-c393106c2417":[2,1,"3",5],"7a182d2a-6a5c-445f-8266-80c190a55157":[1,16,"2",3],"7a27bd00-9025-4707-8a57-49430d7563f7":[3,15,"2",3],"7a80341d-7995-481b-a69a-0611f2b63a6b":[3,3,"3",3],"7b4df589-dc32-4a10-adee-867a15f13144":[3,2,"2",13],"7b74f746-13b6-4b0f-a8ac-f4f69828ea24":[1,15,"2",3],"7c5ab5b4-583c-4df5-8768-097a3ba52701":[2,4,"3",3],"7d58d195-ec72-4547-bd15-9442ff4d89bd":[1,1,"3",3],"7dd30b42-2730-4a4e-b679-92d26c1b5396":[10,2,"1",12],"7f36a4e1-1501-4f04-9048-11b9f87dc262":[5,2,"3",8],"7fa1ac67-682b-4e8c-bf8c-98ac95f41957":[1,6,"1",2],"805e9554-893a-443d-90cc-0354a0b8bcf4":[1,6,"3",10],"80f17c1d-fd21-43a3-a8c7-d6c169c4310e":[14,1,"2",14],"80f6b634-7e78-4795-b2ee-cf3c07419d85":[1,2,"1",2],"818fb48c-9ebd-4cc3-bd1b-8cc82df34c51":[1,3,"3",3],"81ef1869-fb8e-4b3e-a1f6-e0d4a0c40256":[9,3,"",12],"81fd4182-da38-4cef-aa54-48785831d133":[2,4,"4",2],"825bdc43-bf06-4c53-9aff-5f981ae30955":[3,1,"1",5],"8362a63b-21c3-41e4-9005-7d76110beaab":[4,1,"4",5],"850bb998-d62c-4531-9b62-5e44f6e37eb6":[4,7,"1",10],"85358d46-45fd-4cee-8b5d-d68266497030":[2,2,"2",5],"85da1817-5ca9-4590-8139-239b04b9395b":[3,8,"3",3],"861ccc82-f06d-44fa-a48b-b33a4a7e74fc":[9,2,"",12],"8660e4e0-69b7-4f28-b22f-7bfb5a510c24":[2,6,"1",2],"87a2319a-cb49-47fc-9b91-bcc8b4e8f991":[1,1,"2",9],"87cd305b-ecf1-48b5-99d9-6c83333b31c4":[5,2,"3",5],"890d8307-0845-4210-baf4-68f0e04bca51":[4,2,"2",13],"89c10abc-b447-405e-b62e-cf4808c77c4e":[2,1,"1",2],"8b57717a-5756-4b1b-9e79-859bbe7db6f0":[3,2,"3",5],"8b887d16-c557-475b-b1a1-435fc82b1072":[1,5,"1",2],"8ba3ef61-ffa0-4744-afb3-82753639dd0d":[3,1,"",3],"8bcbf4cd-5886-4bc7-9e80-64508f69cf71":[6,4,"1",12],"8c8540e7-bb36-41fe-8db8-2af86200701e":[1,18,"2",3],"8cd339cf-0ae9-4cbb-bd62-1c55f4182c28":[1,14,"1",2],"8cd70c2d-ef08-4477-9b22-c22070ece99b":[8,2,"1",12],"8ced6301-3efb-4a91-9680-824031c766d4":[8,5,"3",10],"8fcc6291-44bd-43e6-91ed-876b68ab5d7c":[4,2,"4",5],"901ed4f0-d6b3-4412-a279-ce6a585c93cb":[10,1,"2",13],"91f22d00-fca0-4c8a-bd67-b66bf01b9d1c":[5,1,"",5],"91f8ac9a-d2ba-4130-804d-434e25ba1568":[5,4,"",12],"922bfb0b-ba27-4ef1-9280-cccc302ada02":[7,3,"",12],"926f47c9-65ae-41d2-a0eb-d8879689be40":[2,5,"2",2],"928cc36d-adb3-4210-9f27-fff78989e83c":[2,1,"",3],"92c71bf6-4a2b-4cc0-a53a-52010a2c0c2a":[3,4,"4",3],"92f05b16-873a-4e73-bcb2-96d30a32d7ba":[1,2,"2",2],"941a24bb-56b8-4e8f-9ae2-59c54dd9d437":[1,1,"",12],"949adf6d-ca73-4171-a598-2fc2a9ad97b7":[2,7,"2",3],"94fab0e9-29c0-4ed7-96e6-e5f426e352eb":[3,3,"2",5],"95598f7b-76b5-4d0c-882d-e4b150da1431":[5,7,"1",10],"95a37720-0796-497a-9c0b-4db87fbea247":[7,2,"3",10],"9619e340-ab83-4512-a12c-858f9b053b06":[5,2,"2",13],"97fcfa0f-55bc-4202-992d-4e96a3764e99":[2,3,"3",2],"9836384c-fa45-4d94-9da5-900b0f07ad06":[5,3,"2",5],"9852b7c9-f4ca-4ff3-a9a1-e00431332ae6":[5,1,"2",13],"98a44553-36c9-4dbe-8634-b5cb9beadfbe":[2,8,"4",3],"991e517d-f85d-4f36-97e2-b287c7ae9789":[2,9,"1",2],"992eaf2c-9ef1-4108-a1bf-b59ac44f720c":[3,4,"3",3],"99bdab26-d095-4b01-973c-76d164a3470a":[2,1,"1",5],"9a027b51-f6fd-41d5-9095-d4b4a4c86571":[3,3,"2",3],"9a8ba87c-60a6-4f5b-a531-f553354650ef":[11,4,"",14],"9b9f19e0-124f-4731-9e48-23462fb76512":[8,1,"",12],"9be1be84-5e6d-453b-9e6a-440adb39cee7":[3,10,"1",10],"9c3904eb-f69b-4de2-8806-793b909dc908":[12,6,"",14],"9ce37ffb-ae91-40fb-bbec-c405eb96f097":[12,2,"2",13],"9d0aeb00-d3de-4a1b-a959-9c1d9020b262":[3,2,"2",13],"9d5fbecb-3e44-4469-90af-c01d576743d2":[9,4,"",12],"9d692dc3-bd53-4d5a-bac6-a2789e31967e":[2,18,"1",2],"9d981bcf-2013-45e7-abcb-5a0da5a00d5b":[1,8,"1",2],"9e10a3bf-a875-408e-8ff5-e52149e6ffa6":[10,2,"2",13],"9e268ff1-87fa-4e1f-bf6e-390b1b2f8d49":[1,10,"2",2],"9e6c474f-90bb-4b67-ba52-635ca2a548f0":[2,1,"4",5],"9e84de2e-269a-488f-a7b8-dc6f98e89bbd":[3,2,"4",3],"9f174954-df1c-4cd7-81d1-b57fe06164ee":[1,12,"1",10],"9f3db700-8b11-4eea-882f-d9863687d073":[1,1,"1",9],"9f9611fc-0766-4ef2-a7e7-3c51113f7a8e":[2,4,"2",2],"a07535f6-9a43-47ab-a173-672c700ce73b":[6,1,"1",9],"a0e7310e-8ef9-482f-9b5b-9317c62a0504":[3,2,"2",5],"a0f123ba-e517-485a-a1e9-a96580f2c8be":[11,4,"",12],"a19b714e-8f35-401c-b798-7a757fc0d167":[1,3,"3",5],"a1bf8f7a-7971-4fd3-b296-acbe2fddb13b":[1,12,"1",2],"a23a57a4-15b7-48b4-ba21-81244260f0f9":[1,18,"4",3],"a29ce14a-eb70-4dbe-be31-45ab470dd87e":[2,9,"3",10],"a314bd9c-5883-4ecc-87a4-b2c1e37c552a":[1,1,"3",5],"a45cefbb-845c-425d-9ed1-ffd42fdf55c8":[2,7,"3",3],"a460b393-da43-4be4-b523-85c38ac80c2e":[8,2,"2",13],"a476d2b1-dab5-47ae-8d4c-074ca432fdf1":[2,2,"3",3],"a47d4552-02ed-483d-b84e-5238de0ad601":[3,2,"3",3],"a56ecfe1-2259-4762-bf1c-492fa7ef5e1e":[2,5,"2",2],"a5ae6bf4-aced-4809-aae5-e4eb29ccaabb":[3,17,"4",3],"a60028ed-20e6-4b79-8189-d83f06de9bcf":[4,1,"1",5],"a716db88-c9b0-43bb-8e6c-ae829bde8ab2":[3,4,"2",3],"a7958ed2-1da0-4f7f-85ab-e54ca2941905":[5,1,"2",14],"a861d1d5-ecb8-4164-af7e-c89cf5d05546":[7,2,"2",13],"a88ac296-c01b-4139-bd3e-a91be82002da":[2,7,"3",10],"a8eff817-05da-4d6a-b79d-e1c3bcfccabf":[1,6,"1",10],"a95ebbd1-b350-4184-8dd1-a0abed8a4a58":[10,1,"2",14],"a9749730-b1d1-4dcf-aab7-56bd382df110":[1,5,"4",2],"a9971446-168c-4cf4-ad88-119c146523e2":[3,1,"2",5],"aab15415-deff-4500-86ea-61dc62d099eb":[5,5,"3",10],"ab34849d-d45a-433a-ba35-76f96c0a9eb5":[2,5,"",2],"ab510913-ae43-4a03-b348-2e16336e52ff":[1,2,"3",8],"abfbabf0-89ea-421c-8044-653aa7085149":[1,13,"1",10],"ac550c3a-0bed-41a5-bee7-6e7eae78f236":[9,1,"2",13],"acb5ae4b-539f-4a75-8616-c085598542e8":[1,17,"2",3],"acb98172-9dfc-4d5f-9846-3f8a8b570f6b":[3,13,"4",3],"ad090135-519b-42d0-9233-d6b5c9371ca5":[3,1,"2",13],"ad41e7ba-8887-47e1-89f7-0c32eac77506":[3,1,"4",3],"ae3a8575-6836-4101-baad-5d5de804f9a9":[3,2,"3",3],"b03f1aa5-da57-469b-9e97-f2827b8ee3f6":[9,4,"1",12],"b061930c-8cba-43f2-86e4-6801bcf6ee7c":[6,4,"",12],"b09100c7-fc2f-4830-87e4-83827f1f22ab":[5,1,"3",5],"b0aeb342-6916-4968-9ccf-9d990580aea0":[9,1,"",12],"b111a072-6fe2-44c7-b784-124207da9ac3":[1,9,"1",10],"b16d7210-0ac9-49ec-9903-ddb5853eee91":[5,1,"2",13],"b1adff2b-41ca-418c-9f52-2f95f1eba05c":[1,1,"",2],"b25ad022-82d4-487c-afac-a7f6085894d1":[3,5,"3",10],"b2724c68-3d28-404c-8326-cf32ad99cb98":[2,1,"",2],"b2b05027-22e0-44bb-86f9-acf278a74599":[1,1,"4",5],"b2e1b288-bf96-4ca9-be85-e9dffcb5259e":[1,5,"",2],"b38087ae-2b09-4897-b340-10401ab6016c":[1,1,"3",5],"b38c818d-456c-4b41-9680-333ccd5ed402":[1,15,"3",3],"b3e5e075-9b08-49dc-a6e0-7d5e3e202bbe":[2,1,"2",2],"b466c632-dc92-4a73-ae7e-cc075a1dcfcb":[8,2,"2",9],"b49942c1-6285-4c67-8ed0-8b8e2c94eed9":[7,1,"1",9],"b49cc49e-0fff-4b09-8c92-6b5e1bf0e6b7":[4,1,"2",14],"b535d59a-897c-4c6d-b3f1-8ac41179c101":[3,7,"4",3],"b5669f1c-eb7f-4dea-af32-4e5fe2eaeca5":[2,3,"2",2],"b5d32879-4e12-4a5c-8395-79a408ba0039":[3,2,"3",8],"b678e882-0afd-4f64-b12f-8382f98fd983":[3,5,"4",3],"b6aff691-6b72-458e-bd82-48231833d81e":[2,9,"2",2],"b7b724cd-6a25-4951-a373-497b05a14d87":[4,10,"1",10],"b839c13a-c0ba-433c-8c99-e3d8b6590690":[2,4,"1",2],"b8970893-0058-413e-bc44-30a2e9ba5626":[1,10,"4",3],"b931a96d-3e93-4f34-b4c9-167a5cd46b3a":[3,14,"3",3],"b97a004a-8d26-4b6a-91a5-6fc7d6405b7b":[6,1,"2",13],"b9e06b25-191e-4714-8561-8b6a58fe0605":[12,3,"1",12],"ba3b3d6f-0302-4ba4-8dfb-9dd355a6f51b":[3,17,"3",3],"bb9d7f89-e505-4694-a79c-61fb62e13a2c":[2,4,"2",2],"bbf80b6d-87c9-4f39-ad46-34bc6668ed46":[2,1,"3",2],"bc2e6959-827e-4e3e-9fce-a1564fd2d580":[2,3,"3",3],"bccbd23e-e915-4d9d-8ca3-027f175c6ce8":[3,2,"4",5],"bd31ba07-d1f1-4f63-ad30-4fb239d22f00":[2,5,"4",3],"bd4f3cd3-5b4b-4dbb-8869-d199698c81c0":[2,4,"3",2],"bdc53c2b-327b-4bd4-aa89-95a14c2b17f0":[9,1,"2",14],"be5db3d8-dd82-4c77-a574-bfb7613d9111":[1,1,"2",14],"bef4d9ea-cbad-424d-aabb-0c2343dfaa41":[1,13,"3",3],"c0014380-c907-4b71-b695-77978e464cdc":[1,17,"3",3],"c073c893-348d-4853-83a8-178799476b0f":[11,4,"1",12],"c098da7a-4066-457d-8660-ad91b7577c48":[1,11,"4",3],"c0a14b7c-8ee1-44c5-ade0-eeefb81d0173":[1,2,"2",13],"c0fd311d-fcdc-49a1-8b88-87b5d20c9729":[6,1,"2",14],"c1ee6b26-1f50-4d5c-bc97-7b8f6a543d71":[2,2,"3",5],"c20158e1-0576-47c1-9919-0cedd8c22989":[1,9,"2",3],"c2ac0adb-5ff7-47e7-9ad9-772bed48fdd4":[2,3,"1",10],"c2b1a9c1-ad8e-4b2c-a5f2-7d4c70ac9384":[1,10,"3",3],"c314cd51-a06a-46b4-aff9-aa89c9c0895f":[10,10,"1",10],"c34b0c12-5953-44c4-be9b-ae4fd860c088":[2,1,"4",2],"c3591710-26ff-4ac9-b95b-ba1de751c1e8":[3,2,"3",10],"c413f4f8-2136-4803-97e6-f7d1d494f4b0":[6,2,"2",13],"c482ab40-6253-4c31-9d35-5329a73c60f0":[4,3,"1",5],"c4d207d9-7c5e-4a08-87c2-26798f8004a6":[13,6,"",14],"c5a261e6-14d3-4577-8f00-8ba8a4fe347f":[2,1,"2",2],"c5c3d1a7-aecd-4a12-a3f2-b394232e85e8":[2,16,"1",2],"c5f2cfe4-2ab5-46de-b44d-686544311ce8":[4,1,"2",13],"c64c70a0-b5ca-4e0b-a5e8-1c446cf8e500":[3,1,"",12],"c7b3fb0f-c04a-44ce-8962-0c132af460ad":[2,7,"1",2],"c8435b7e-6954-449d-992a-dc9f4753480e":[9,2,"2",13],"ca0c994a-d131-4a84-93c2-63f0fd2d923f":[1,4,"",12],"cacfd8d1-898b-4727-bcb4-8d10dadf78ae":[2,3,"4",3],"cc0d50e1-714b-407a-a9a8-3a985a2af5bf":[5,2,"2",5],"cc3225c7-b7f8-427f-b6db-33bc97b22894":[3,8,"2",3],"cdef96f2-6b1f-4fd9-82f4-f028446c842d":[3,4,"",12],"ce56fd54-090b-46d7-bb34-26f02ef76fd1":[3,6,"3",3],"ced97f85-0dac-4961-8788-facad16c98ec":[1,5,"1",2],"cedc1ef2-799e-464e-ac21-beedfe3de768":[7,1,"2",13],"cf7237db-40eb-4339-8030-1fc42f55a662":[3,3,"3",5],"d13482ec-eae0-436f-ba35-6c9d1df1d54f":[2,3,"1",5],"d1861237-f965-469d-a294-359d090565f5":[2,2,"1",2],"d26bd417-c74e-41d9-9f57-a02fbd14a378":[6,2,"",12],"d29ef601-b043-46fb-9dc3-2f12699224cf":[3,15,"3",3],"d32227a2-6a54-4212-aa6e-965ecc96d058":[1,5,"2",2],"d48baaa3-1907-408e-9d22-c717f2311b93":[1,8,"4",2],"d5d4f409-5c87-4700-8830-51b0a2e9ad6a":[9,5,"3",10],"d663bba9-8d5e-4efb-9b4f-8afaf68c5960":[3,13,"2",3],"d6db1b9f-57a1-4c8f-8c16-8a956a6376f0":[1,8,"3",2],"d8642595-59a8-4c5f-8522-2311d20da1cf":[5,2,"2",13],"d8b7c6f8-1277-4f0b-aeb6-99cdeba07d43":[2,6,"4",3],"d8d93428-56f1-4fac-a7b1-8766ddbcd9ca":[1,3,"4",2],"d9be3858-3454-452d-b3dd-43e0cfe5db29":[14,4,"",14],"da6298b3-001a-4176-a433-ec67127497e4":[2,6,"1",2],"dab1c9bf-3bcf-4d92-9c58-cbc2a285dfc3":[7,2,"2",13],"db4f927e-61e7-4576-a3bb-a7e19919b388":[1,12,"3",10],"dbea122a-4822-439f-8366-10e3b6bc7edb":[1,4,"4",2],"dcc6a64f-0244-47ab-bb04-a1fc8b72b96d":[3,11,"2",3],"dd35edcf-b80f-48af-987e-cf5db19a5d87":[3,5,"4",3],"de69caf6-b507-4ca7-9149-7bb393b45007":[1,9,"4",3],"decf8520-ee85-45c4-8c98-db9646ce21ab":[3,17,"2",3],"df63d908-8ed1-4fb8-94b8-07ede265982e":[1,2,"",2],"df9ea22e-61a6-4f85-9e7b-41389946c2f5":[8,1,"1",9],"dfd85465-a45c-4c53-842e-e8461d3a8f7f":[2,2,"",12],"dfeac88f-eb0a-479f-99c0-4bfdcaad473e":[1,5,"2",2],"e099e770-881f-4c9d-944e-c108506057d7":[1,2,"4",5],"e28cf795-fa10-4407-bf78-433835fb0660":[11,1,"2",13],"e2b65724-a61c-4f38-9a9b-bd5b49f1bec0":[3,3,"",12],"e3429104-cca9-41f2-8f84-02f1b65dd132":[3,16,"2",3],"e3571c7d-6dea-4715-a94d-e0a4efc597b4":[5,2,"2",9],"e4834486-1bb8-4eb2-8225-18d96253ce4e":[3,11,"3",3],"e4d53c96-3c36-4c84-903f-e9826dada109":[5,1,"3",5],"e514e7a3-aa98-4cb3-8d8a-ac2db9191cdd":[1,6,"3",2],"e5bc38f8-368e-4a7d-bdf1-f0bfb70d43e3":[2,2,"2",9],"e62cfc51-2106-4d75-8093-134fa4d43a88":[1,2,"1",10],"e6fe8ad7-3984-4c94-ba6f-449141effe15":[3,8,"4",3],"e778e898-1141-4ef7-94e5-0b58d16d8a15":[4,2,"",12],"e77e56e3-072c-4ebf-a639-aa454b5262e4":[2,3,"1",2],"e798b898-611d-4c5e-8af7-26d3b256c7bb":[1,1,"4",3],"e7a7457c-cc59-483d-845d-cf0d4502786a":[1,12,"4",3],"e7b3aa59-321f-4a74-a289-3802291e0b2f":[1,12,"3",3],"e8987a63-7126-447e-96e6-23433aa9fe6f":[4,1,"2",9],"e8c9a38c-d990-4e45-b206-e780b7b79651":[1,8,"1",2],"e905a27b-6828-4673-8443-8ccde24521e2":[1,3,"1",2],"e90b94d0-f58e-4305-8dea-8fb5e1a01e8d":[1,4,"3",3],"e957cebc-09c6-460d-bf5e-c6f4d9d091e0":[7,2,"1",12],"e9667f9a-bb95-4b26-8059-28e179094631":[3,5,"2",3],"ea148d86-baef-4373-8561-18a967d0a148":[1,2,"2",5],"eb586ba8-5963-4e58-8378-f71a99dda9bf":[1,10,"3",10],"eb6bbbaa-1005-40ca-ab86-46333d4c1787":[3,2,"4",3],"ec01587f-3b51-4ad3-9027-bf9cd2de067f":[1,13,"1",2],"ec42fd01-11a7-48c1-939c-62baacf355bf":[1,8,"3",10],"ec76376c-64f7-4bd8-ab85-59cc1be9b531":[6,2,"3",10],"ec8f853b-1ae9-48eb-a0b5-dbf38f56cd73":[2,4,"1",12],"eca13ac2-db34-40b5-a5c2-3f2076078c4b":[2,6,"3",2],"ed29cf49-e79d-4a53-9711-80b85c8043dc":[1,1,"4\u20135",1],"ed42c83d-d376-467e-ba28-88b46269b2c1":[5,2,"",12],"ede084aa-4cb6-4bda-989a-34a937f262fa":[8,2,"",12],"eedef702-2a70-4451-92be-24156e6abce1":[1,3,"",12],"effd7c3d-28b6-4ec5-ab19-f20e05bed2d5":[6,1,"",12],"f016e0e8-5f6b-4ecf-ba92-d0266f562ead":[1,1,"2",2],"f0d5e851-bbd7-46b9-bae3-5e17a45f06e2":[9,2,"2",13],"f0de5523-9e9f-4df5-b5b2-c1abc82c41d3":[7,1,"2",13],"f0e676bc-d5d3-4858-966f-1fe20761fe3a":[2,1,"1",10],"f0f17960-28cf-41d2-acab-e4471a3cba64":[2,1,"",12],"f0f72426-7b7e-45e2-b618-2eae7d345a19":[10,6,"",14],"f127fc2a-aeae-477f-8a76-d5c2f557ae3e":[3,5,"3",3],"f135132c-8d42-4d2c-b495-d4f31c13ea9b":[3,1,"2",5],"f17ff50d-2849-4f64-9e9f-1ed020ac0633":[2,6,"2",3],"f230ae4c-edc4-40b6-a0a7-ff47739c6631":[4,4,"",12],"f270586a-d268-475f-b8a0-384f7c14a8b5":[3,1,"4",5],"f2e5f045-7099-4b51-b486-9798f4095c86":[2,8,"1",2],"f372924e-a7d3-488c-b19f-ff27262a0416":[1,9,"3",3],"f3924f1d-6405-47e6-ae80-cff927f155fc":[1,13,"2",3],"f43aed55-a639-4fe3-9b45-70f2c2389cde":[3,10,"4",3],"f45d1cc4-8936-4df7-b718-23ebdc788da9":[1,7,"1",2],"f4b1f72d-3c66-4973-893a-c8c764f3038e":[3,1,"2",13],"f52b1700-2798-41b7-b6b1-f58f2792a1e1":[2,3,"2",5],"f554fd04-da16-44da-b751-7a71aa23ec9b":[1,3,"3",10],"f58e0912-6e47-448f-9af9-1088c2f8f223":[2,1,"3",5],"f59cbcde-0013-40c8-a037-371631785c4c":[1,16,"1",2],"f5d758d0-5424-41ad-a0f6-16df9f8ce668":[2,2,"2",2],"f5e649a0-53d7-4784-bcd3-cda258082eae":[3,12,"2",3],"f5ed475e-50d7-453c-869e-cc7b2be16f17":[1,2,"2",2],"f751c05b-598e-4489-afc8-7bfa0dd3adaa":[1,2,"2",9],"f7c9bdb5-f3ed-4575-8d9c-8129c1975043":[5,1,"2",5],"f7caa3c3-34a3-4f79-89c4-0a3375590518":[5,1,"1",5],"f7d94243-50c2-4b8b-9638-6cc645e33744":[1,1,"",2],"f9097ae9-81b3-482b-9d1b-845a4f3781ee":[7,4,"",12],"f90e4169-81ef-47f8-8368-26314a181e37":[1,2,"2",13],"f9220abc-4004-49ff-a501-d0c631fafa68":[4,1,"2",5],"f951735a-b59b-4c5d-941d-b46e6273d821":[13,1,"2",13],"f98f10f8-881b-4818-8fda-60de262dd694":[2,4,"",2],"f9954a9b-e146-44c2-985a-966fb8d9d4f7":[4,1,"3",5],"f999612f-218f-42b5-b27f-1247a95dc396":[2,13,"1",2],"fa0edba0-2130-402f-a35e-d659feb68af1":[1,1,"1",2],"fa230e41-e3d2-4460-86f2-91a9ebfdf1f3":[1,1,"2",2],"fa2c9db7-1226-42f2-8d7f-44a2b7866fcb":[8,1,"2",13],"fab1cf15-f365-46c2-a2d6-c1b891d793c2":[3,11,"4",3],"fadc2fa7-28d1-4246-a9b6-2d17443702ea":[2,1,"2",3],"fb6dc809-41bc-47a6-aa1b-3d6276636c51":[1,11,"1",2],"fb9d6080-6816-486a-8a29-b3d8519f9247":[2,3,"1",2],"fba011c1-8dff-4695-a7af-2f55398a3686":[2,2,"2",13],"fbf24cee-8ff5-4ca3-b791-0ce121b3b447":[1,4,"2",2],"fc23d16c-e1bd-4189-b5bd-50756a885bd8":[5,3,"",12],"fd0ff5ab-b793-4542-9240-0f422981f0b1":[3,1,"3",3],"fd544525-cd90-44a8-b42e-8d208553e8a1":[2,1,"2",9],"fe0ca64f-718e-45ca-b331-51c2791b4926":[3,9,"3",3],"fe68d372-28f9-4d92-a922-244b36eb42bf":[1,2,"3",2],"fe891ed0-a7ef-4a4e-812d-c662edeade9d":[1,15,"1",2],"01156f6b-aef5-4b47-ae4e-91149bc2722a":[5,3,"1",7],"028c5320-7005-4030-a23c-3b34da049a04":[5,1,"-2",5],"0332c7dc-a06b-4b58-ab02-b11d62a95d20":[4,1,"3",6],"05954545-0726-41ab-b5c7-375affdeba24":[6,1,"1",7],"08a158c7-cb45-4277-92a2-ae8e86398c7e":[2,1,"1",5],"0a822b61-0922-460a-90eb-45ffbd856ad7":[4,2,"2",6],"0b2558c9-842e-4e5a-8370-265b9fdb7f1e":[2,1,"-2",5],"0be44a5c-7e5e-4672-a966-377ce88e5935":[6,3,"2",7],"0f522a0c-9fc1-4642-a226-46bcb46c5111":[5,3,"2",7],"107c8527-06ec-4e71-bc6b-cd9a5b569b2f":[5,1,"1",7],"12b2fedc-a4df-471a-a00e-5f27561fb10c":[1,1,"2",5],"12c8c40d-2eaa-43f9-bebb-b9c9d518af29":[1,3,"1",7],"16cb2520-9325-4913-b0fa-76ed291b6396":[3,3,"3",7],"1be1c6ce-79a8-49d5-b379-68256b74b396":[4,1,"2",6],"1f260ea8-5831-4dee-aad2-73fc487451bc":[6,3,"1",7],"20e45fbb-b2c0-4c63-9abd-f54cb0990c6a":[4,1,"1",7],"215cfa9f-a7e2-4471-8a5e-6c57b1c09512":[5,1,"1",5],"293b28ff-d933-4f14-8711-1ef44d53568d":[1,1,"-2",5],"29c6c330-7fda-476f-80e4-5cc247b5cebf":[6,1,"3",6],"2a5efb8b-b2ec-4957-b14d-a3d866ca8686":[2,3,"2",7],"2c47cddb-fbff-4f83-808c-40e537718c35":[6,1,"1",7],"2c62e85d-0aed-4054-9742-47048d4e125b":[7,1,"2",7],"2eb3d28d-ef45-4b46-9068-f06f9ad3d549":[3,1,"2",5],"3513cc02-c2c4-4153-a27a-652513218778":[4,1,"1",5],"35483aa6-03ba-4daa-ba51-5d1aa7c87267":[2,1,"2",6],"36b580d2-5129-47a0-bb29-0a6c95d7634c":[3,2,"2",6],"377e3742-7262-4f5b-ad44-1b60d376a042":[7,1,"3",7],"385fd14f-ba67-4f54-a44f-e249faca791e":[5,2,"3",6],"3b2d1abb-d091-4e8b-9aca-75c48e264f8c":[6,3,"3",7],"3d4e315a-b823-48a6-b3a3-6798aa104536":[1,2,"1",7],"3dddfd84-d960-490f-a5c7-fb830297192a":[1,2,"3",6],"3e52a139-338b-4f37-b504-07b1b78cb775":[3,1,"-2",5],"3e5bc593-ab4b-4f5b-99c8-32fdbf3cc8b4":[1,1,"1",7],"4054821f-ce51-4f1b-81e4-452cb8a6f73a":[6,2,"4",6],"41c07307-7efc-49cc-8ca4-c8b66edfecc5":[5,2,"4",6],"474c3345-5152-41a7-88b9-e6e8ab420ae4":[2,1,"3",6],"4bca23bc-4750-45e4-a49a-ed126795b9d5":[1,2,"3",7],"50275405-fa08-462f-8751-36635917e65f":[4,3,"1",7],"507c9097-a90a-47f3-85b2-1ef9366f111b":[1,1,"-1",1],"5515bba7-d94f-45e3-998a-5eff929e4d76":[2,1,"2",5],"59d58bd8-2403-49f0-a98d-fe95b11a9249":[5,3,"3",7],"677734f9-8669-48e6-9f16-5489a4fc672d":[3,3,"2",7],"6848c6db-c46c-4422-95fb-f4e6f9cc5aec":[1,3,"3",7],"6e03f7b4-9eda-4c48-9173-467d657cfe0d":[3,1,"1",7],"6fc9f223-2ecd-4c80-86f2-9dcddace5d77":[2,1,"1",7],"731d3b59-5652-4ead-bee1-d7f4d26056a6":[7,1,"1",7],"7336c124-c494-4520-8b4d-a3ff85793882":[6,1,"2",7],"738454d5-c6fe-434c-ac56-f4730eeab0d9":[1,4,"1",7],"79813fca-e03a-46f8-a223-cf8aece12118":[2,2,"4",6],"7a3c113c-dbad-4915-a873-00127b5af5d0":[2,1,"4",6],"838fbbf6-aa6b-4645-8a6c-8925369c131c":[5,1,"4",6],"88ac612c-dcde-4bf9-986b-f4f8d68d6665":[6,1,"2",6],"8e5ecf4e-e53d-427b-972a-76ad34b45203":[3,2,"4",6],"9072c2b3-c215-4698-b802-e068f02bfa7a":[4,1,"4",6],"a5bb5ff8-0520-423a-a73e-3dd5b643513d":[1,2,"2",7],"a5f7b536-4c7a-4ea0-831e-993735187512":[7,1,"1",7],"a888f81b-f741-4f26-9e9d-3ebf7d0844f5":[6,2,"2",6],"a8e53058-56b8-49a1-8a83-9e0d20978e92":[3,2,"3",6],"aee5de23-4f36-4da2-adb6-5ed083f34745":[3,1,"1",5],"b1d1e470-cc99-4864-bf1e-bcfbe8f33ae1":[1,1,"1",5],"b757cd19-e56b-42e1-84fb-ce59fcebbf6e":[7,3,"2",7],"b913d16a-8446-4067-b3d8-3916cdab2946":[5,1,"2",5],"b9823978-2ae4-4106-88c8-d0e38b9403f4":[2,2,"3",6],"bb5d4e83-bc0a-431b-bcf9-5eb2691cf22c":[3,3,"1",7],"c5cd1327-bc82-4dfa-8bec-8bbce14d1f23":[2,2,"2",6],"ccb762d4-f360-4420-8deb-df1510314f12":[6,1,"4",6],"cdbb7f52-89f6-42d7-8c22-6d2256f7884d":[4,1,"-2",5],"d127c7a2-ea56-4d28-a4fc-83bc4fb3b509":[1,2,"4",6],"d6169398-ba6e-4f83-8d29-a0ef92281369":[4,3,"3",7],"d880a446-35ac-42ac-a484-f52579d2cc80":[1,4,"3",7],"db7e6a01-100c-4aa8-b4c8-ba6184c94ca4":[7,3,"3",7],"dc4e12a3-c59e-4420-9bc5-ef08f3322098":[4,1,"2",5],"defc8f55-e090-44c6-b5bb-e35e5f10212c":[4,2,"3",6],"e028b4ca-a449-4454-bf53-519e13623fb7":[2,3,"1",7],"e0480d9b-0d09-49e2-95f9-7b0680deae12":[1,3,"2",7],"e33fb88c-86bb-4284-acb3-8a1dc52e97d6":[6,1,"3",7],"e854db09-5273-49e7-8edf-89b8506ae356":[5,1,"3",6],"ea1638ea-a8a7-413f-939d-af74279d1dc4":[2,3,"3",7],"eb3ffc86-1a1a-49bc-a104-4a8a68e29eec":[4,3,"2",7],"ec5a3842-4d14-4f62-9020-cac912595bb7":[5,1,"2",6],"f54a09d3-0bdd-410e-8aab-c8dca368c13e":[1,2,"2",6],"f600e631-9ae8-49fe-b104-58ea851a3e4a":[6,2,"3",6],"f8e0b84b-12d5-466f-a09d-73ffa8571be2":[7,3,"1",7],"f995d14f-d1d0-494f-aa13-670ce1e0b125":[5,2,"2",6],"fa8a4c72-598d-4c57-a086-d1761b870f75":[1,4,"2",7],"fd9e7f7c-e083-42f8-9a00-c17ab742f03c":[4,2,"4",6]};const verifiedMasterplanUnitLayout={"9cd6e8bd-6988-45d5-8ed3-981b46766c2f":[1,1,"2",7],"0e8b457e-cbfe-496f-a546-310fd7e992a4":[2,1,"2",7],"61c42b37-772e-4e99-87e7-fe9d46d0acbc":[3,1,"2",7],"4bf1f496-f60a-4ce8-808d-32bf966a56ac":[4,1,"2",7],"5ca021ff-7f68-44cb-bf04-0abc8ddf3137":[5,1,"2",7],"833916c5-2717-4068-b4b0-303958496f23":[6,1,"2",7],"f30ec0f7-ee25-4b32-90d4-4d025a65a378":[7,1,"2",7],"80ff889d-0222-4051-8f84-9a874c24203c":[2,1,"1",20],"b982576e-1346-442f-9261-b6be315bc562":[2,2,"1",20],"961b3ad2-1700-45fa-8b9f-9f160b36f64b":[2,3,"1",20],"e18a66b9-1b4f-4336-8e8f-e47f0bb9adb8":[2,4,"1",20],"c7a6bf8a-3e3c-4b7f-854c-fd752a08f3db":[2,5,"1",20],"2dcba6a3-f6c4-4b31-8e18-04040c7ab612":[4,2,"1",20],"dd5ffe76-fcdd-4bc5-aeb6-4f49f3381e24":[5,2,"1",20],"f979c885-b772-4a80-af48-ef93b61e3eb8":[6,2,"1",20],"5d456f0d-1d87-44f4-ba1f-307c4510cff4":[7,2,"1",20],"20dd7c82-535d-437c-8039-99091324987b":[8,2,"1",20],"97fa577f-937f-4943-a821-f4159c82508b":[9,2,"1",20],"ed5aef54-7e68-4b2c-9e3b-b6421c5dd5a1":[10,2,"1",20],"35f52117-f968-4dff-a48e-1d6a17208149":[11,2,"1",20],"25860e40-7e92-4b8f-a27d-1cbbaa8890ea":[13,4,"1",20],"63a2ff85-eda2-4cf3-974d-35295e0ecde0":[14,4,"1",20],"1dc93a92-8876-4e23-a0d3-569cc2f9c72a":[15,4,"1",20],"14805afc-c076-42bd-b64d-79f1598bfdd5":[16,4,"1",20],"66b276ac-2c61-4a13-b025-4e2a525db87a":[17,4,"1",20],"9aa8e4ea-246b-47e1-8f97-8b3ea5c1d9da":[18,4,"1",20],"3d5db987-17bb-4e62-b5d2-a7334ff679bf":[19,4,"1",20],"c3dccc53-8fb2-40cf-bb67-a0ae317fd03e":[20,4,"1",20],"975d3b1c-63b6-48ed-a082-52bfdcdcbe53":[1,7,"1",20],"84d3460b-84c4-497a-b88a-dd950c827dfa":[2,7,"1",20],"44a5068b-cd1a-4266-b6b3-f7a200a9b44e":[3,7,"1",20],"0ee93a0a-ba7a-4456-a29a-f65ee22d5627":[4,7,"1",20],"375e7d7e-8dda-4163-a59a-c415fb4cc4a5":[5,7,"1",20],"1a183327-2fcb-4e0e-86a9-f743ecd8bf9a":[6,7,"1",20],"43545adb-29e4-45f1-a008-bd73b34d7f68":[7,7,"1",20],"2743c2a1-57bf-49e7-9d39-d8f172792a42":[8,7,"1",20],"eb3b07d2-2e50-4c37-a9bb-78624229f6dd":[9,7,"1",20],"065021b8-48ab-4b40-9091-2e7339582a3c":[10,7,"1",20],"dc4cdece-c513-4725-b15f-9c4edf3949e0":[11,7,"1",20],"1a0676f1-1c20-4d97-af7c-5bd7298c3fb5":[12,7,"1",20],"5b1cdc90-21cc-4c32-b029-b6d6fd44f9e9":[13,7,"1",20],"1cf21b72-175c-40f9-b81a-ac719d57c3da":[14,7,"1",20],"190f318d-3159-4598-8bcb-52cdf05e5c89":[15,7,"1",20],"fe1d792f-9f24-4c69-bc22-6a2fa8d89e90":[16,7,"1",20],"107f70c8-6a9c-4125-b777-c10f211d106c":[17,7,"1",20],"6ab50fe2-8c7b-4f18-8aae-4f5bd63e4d91":[18,7,"1",20],"0925a5f1-ec9e-4818-a8d0-b64751e7fb72":[19,7,"1",20],"1f866bda-87a1-4f49-a6db-f0c1c3767abd":[20,7,"1",20],"9f3db700-8b11-4eea-882f-d9863687d073":[1,1,"1",11],"2bcca680-3295-4589-9833-09da245da885":[2,1,"1",11],"0180c374-7e8c-4ad2-8834-137589ce6aeb":[4,1,"1",11],"6ded90cf-2d1d-4c66-89a0-6f980d68081e":[5,1,"1",11],"43c80438-c6c6-4110-ad9b-f660c4dbe69e":[6,1,"1",11],"a07535f6-9a43-47ab-a173-672c700ce73b":[8,1,"1",11],"b49942c1-6285-4c67-8ed0-8b8e2c94eed9":[9,1,"1",11],"df9ea22e-61a6-4f85-9e7b-41389946c2f5":[10,1,"1",11],"07dae8a6-25f7-4bc3-a7d4-8baabc9526ec":[11,1,"1",11],"87a2319a-cb49-47fc-9b91-bcc8b4e8f991":[1,1,"2",11],"fd544525-cd90-44a8-b42e-8d208553e8a1":[2,1,"2",11],"e8987a63-7126-447e-96e6-23433aa9fe6f":[4,1,"2",11],"6b74a875-8d72-491e-be41-31e1c825028a":[6,1,"2",11],"f751c05b-598e-4489-afc8-7bfa0dd3adaa":[1,2,"2",11],"e5bc38f8-368e-4a7d-bdf1-f0bfb70d43e3":[2,2,"2",11],"0e8e978a-c584-4023-b588-6c0112f9a2ef":[4,2,"2",11],"5b4498d6-06a3-4315-b522-176ece96535b":[5,2,"2",11],"e3571c7d-6dea-4715-a94d-e0a4efc597b4":[6,2,"2",11],"3038f53f-8429-403c-bfc1-48d2a780885b":[8,2,"2",11],"3854538b-28d4-40a9-8589-7697671b2ec3":[9,2,"2",11],"b466c632-dc92-4a73-ae7e-cc075a1dcfcb":[10,2,"2",11],"72b28a65-49ea-42ba-bab6-f0a73a95ce00":[11,2,"2",11],"3e5636cd-c06b-41f4-aea8-c31b54976ee7":[2,1,"3",11],"0085baf5-92c2-420e-8e57-f45770a1b68f":[5,1,"3",11],"7f36a4e1-1501-4f04-9048-11b9f87dc262":[6,1,"3",11],"218868b2-8c4a-46ad-981b-3438e0cb0b6d":[9,1,"3",11],"ab510913-ae43-4a03-b348-2e16336e52ff":[1,2,"3",11],"376cef00-154f-4cd0-961e-8c0b3638f122":[2,2,"3",11],"b5d32879-4e12-4a5c-8395-79a408ba0039":[4,2,"3",11],"4720f8e5-fbb3-433a-b3b2-070a3b61bb07":[8,2,"3",11],"5de43946-c478-4e97-8013-1f9893602510":[9,2,"3",11],"2149ebcb-888e-4c1d-b60a-f5992672414b":[10,2,"3",11],"fa0edba0-2130-402f-a35e-d659feb68af1":[1,1,"1",3],"89c10abc-b447-405e-b62e-cf4808c77c4e":[3,1,"1",3],"80f6b634-7e78-4795-b2ee-cf3c07419d85":[1,2,"1",3],"6a132392-4c7b-4f8a-ac5c-2a960ca841f9":[3,2,"1",3],"e905a27b-6828-4673-8443-8ccde24521e2":[1,3,"1",3],"e77e56e3-072c-4ebf-a639-aa454b5262e4":[3,3,"1",3],"01ff4e77-e623-4821-b7e6-b4ad28cb87f5":[1,4,"1",3],"1ec36c56-a67a-4901-b84d-d190e20a54ad":[3,4,"1",3],"ced97f85-0dac-4961-8788-facad16c98ec":[1,5,"1",3],"728dcff6-a358-499e-a1f3-a32f581ae1fa":[3,5,"1",3],"fa230e41-e3d2-4460-86f2-91a9ebfdf1f3":[1,1,"2",3],"b3e5e075-9b08-49dc-a6e0-7d5e3e202bbe":[3,1,"2",3],"f5ed475e-50d7-453c-869e-cc7b2be16f17":[1,2,"2",3],"f5d758d0-5424-41ad-a0f6-16df9f8ce668":[3,2,"2",3],"2c3f73b8-51a6-4f0e-a9f4-8649119fc0b9":[1,3,"2",3],"5f7645d4-9ec6-44a1-b129-8b982a260e2d":[3,3,"2",3],"58806e80-42c5-4a37-892a-94dcec944333":[1,4,"2",3],"9f9611fc-0766-4ef2-a7e7-3c51113f7a8e":[3,4,"2",3],"d32227a2-6a54-4212-aa6e-965ecc96d058":[1,5,"2",3],"a56ecfe1-2259-4762-bf1c-492fa7ef5e1e":[3,5,"2",3],"7d58d195-ec72-4547-bd15-9442ff4d89bd":[1,1,"3",3],"fd0ff5ab-b793-4542-9240-0f422981f0b1":[3,1,"3",3],"1c382dcd-9f2b-46a3-8709-132c4aa4d881":[1,2,"3",3],"a47d4552-02ed-483d-b84e-5238de0ad601":[3,2,"3",3],"818fb48c-9ebd-4cc3-bd1b-8cc82df34c51":[1,3,"3",3],"5504b61f-7ad0-445c-808e-8dc8aeb7ff5c":[3,3,"3",3],"e90b94d0-f58e-4305-8dea-8fb5e1a01e8d":[1,4,"3",3],"3e89186e-cff9-4c3b-903c-35485bcd1831":[3,4,"3",3],"6ad9ed68-ec3f-45f6-a2ab-4dfa89d05fc4":[1,5,"3",3],"2cf727b1-d0eb-4ec1-9d94-fcc5e2396e30":[2,5,"3",3],"f127fc2a-aeae-477f-8a76-d5c2f557ae3e":[3,5,"3",3],"e798b898-611d-4c5e-8af7-26d3b256c7bb":[1,1,"4",3],"4b2710be-829b-4b8f-ba80-fd12e43837cf":[3,1,"4",3],"27e2a64f-4578-4c7e-99ce-b54ef48e18a1":[1,2,"4",3],"9e84de2e-269a-488f-a7b8-dc6f98e89bbd":[3,2,"4",3],"068599d6-1ec4-4106-8ddc-58e311c3922a":[1,3,"4",3],"35cc5eec-5496-4a5b-96cb-1da103be31c9":[3,3,"4",3],"2dc22485-6f0d-4fe3-bbc4-89eae7fbfa2d":[1,4,"4",3],"92c71bf6-4a2b-4cc0-a53a-52010a2c0c2a":[3,4,"4",3],"4bc03b94-b919-496d-9493-a15fd610af97":[1,5,"4",3],"bd31ba07-d1f1-4f63-ad30-4fb239d22f00":[2,5,"4",3],"b678e882-0afd-4f64-b12f-8382f98fd983":[3,5,"4",3],"2d1965e6-220a-4aab-9ed5-45d6254219db":[1,1,"",3],"928cc36d-adb3-4210-9f27-fff78989e83c":[2,1,"",3],"8ba3ef61-ffa0-4744-afb3-82753639dd0d":[3,1,"",3]};Object.assign(spatialUnitLayout,verifiedMasterplanUnitLayout);
/* xo-hotel-floor33-reviewed-20261104:start */
/* XO geometry is initialized at module scope; card overrides remain local below. */

Object.assign(spatialUnitLayout,{"0c2a69c7-b5f0-450d-bdce-f26b46140a0a":[5,2,"1",5],"376d4e70-7824-4d9b-a0a5-0cbef8c31571":[5,3,"1",5],"9836384c-fa45-4d94-9da5-900b0f07ad06":[5,2,"2",5],"cc0d50e1-714b-407a-a9a8-3a985a2af5bf":[5,3,"2",5],"795d35bb-56e6-4f37-bc50-54b23666e38a":[5,2,"3",5],"87cd305b-ecf1-48b5-99d9-6c83333b31c4":[5,3,"3",5]});
/* xo-hotel-floor33-reviewed-20261104:end */
function spatialX(u){return spatialUnitLayout[u.id]?.[0]||Number(u.data.positionX)||1}function spatialY(u){return spatialUnitLayout[u.id]?.[1]||Number(u.data.positionY)||1}function spatialFloor(u){return spatialUnitLayout[u.id]?.[2]??String(u.data.floor||"")}function spatialColumns(units){return Math.max(1,...units.map(u=>spatialUnitLayout[u.id]?.[3]||spatialX(u)))}function projectConstructionOverview(project,blocks){const relevant=blocks.filter(b=>b.data.project===project.id),own=project.data.constructionStatus;const completed=own==="Достроено"||(relevant.length>0&&relevant.every(b=>b.data.constructionStatus==="Достроено"));if(completed)return {label:"Построен",tone:"built",icon:"✓"};if(relevant.some(b=>b.data.constructionStatus==="Достроено"))return {label:"Частично построен",tone:"partial",icon:"◐"};if(own==="Строится"||relevant.some(b=>b.data.constructionStatus==="Строится")||[project,...relevant].some(record=>{const text=String(record.data.constructionCompletionText||""),today=new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Makassar"});let match;const dates=/\b(\d{2})\.(\d{2})\.(20\d{2})\b/g;while((match=dates.exec(text)))if(match[3]+"-"+match[2]+"-"+match[1]>=today)return true;const quarters=/\b(IV|III|II|I)\s*квартал\s*(20\d{2})/g;while((match=quarters.exec(text))){const month={I:"03",II:"06",III:"09",IV:"12"}[match[1]];if(match[2]+"-"+month+"-31">=today)return true}return false}))return {label:"Строится",tone:"building",icon:"◷"};return {label:"Статус уточняется",tone:"unknown",icon:"○"}}function projectConstructionBadge(project,blocks){const base=projectConstructionOverview(project,blocks);if(base.tone==="built")return base;const current=projectCurrentConstructionStages[project.id];return {...base,label:current?.label||"Этап уточняется",detail:current?.detail||"В источнике нет однозначно подтверждённого текущего этапа. Плановая дата не определяет фактически выполняемые работы.",icon:current?"◷":"○"}}const constructionKnownCurrent=new Map([
 ["a3e3315e-bf7c-5f50-b0f1-c4ed0b1fc251","Каркас и мезонин"],
 ["11f5b202-ffff-5df4-b802-be3e79009e1b","Кладка стен и инженерные сети"],
 ["f011d16f-1c3c-5cfb-b9ce-2bf63a45bcfc","Кладка стен"],
 ["d159d657-0fb8-5fa7-8af2-3ca4f66a18f1","Фундаментные работы"]
]);
// Current work from the construction schedule and dated construction reports.
const constructionBlockProgress = new Map([
 ["f3ab2cc8-5d94-465e-8b38-20db6deeeae5", {label:"Виллы", stage:3, work:"Кладка стен"}],
 ["0232bfec-14f5-49ef-922a-c2bc309b7eaf", {label:"Блок A · апартаменты", stage:3, work:"Кладка стен", shared:true}],
 ["ce21ab6a-d069-4df1-a132-219da5786ad0", {label:"Блок B · смешанный", stage:3, work:"Кладка стен", shared:true}],
 ["179e24bb-2be7-4348-89d0-e0b5c89dbbcd", {label:"Виллы", stage:4, work:"Кладка перегородок", note:"В той же записи указаны работы по бассейнам. В графике бассейны относятся к этапу 3."}],
 ["154fb080-504c-486d-bfda-2afc87673892", {label:"Апартаменты", before:1, work:"Расчистка территории и подготовка котлована", shortWork:"Расчистка и котлован"}],
 ["7dcfc4c9-6642-4970-8b6e-8164883180de", {label:"Блок A · смешанный", stage:1, work:"Заливка фундамента"}],
 ["09cba997-2519-4c7e-a88f-d7840aa60571", {label:"Блок B · смешанный", stage:1, work:"Фундаментные работы", note:"По видеоотчёту на 1 ноября 2026 опалубка, армирование и бетонирование фундамента выполнены на 100%. Армирование лестницы, лифтовой шахты и подпорных стен — на 50%.", sourceUrl:"https://youtu.be/8-O-lWZkkwY?t=50"}],
 ["1459fa77-042c-4cd1-b602-d8c260603468", {label:"Блок C · виллы", before:1, work:"Земляные работы"}],
 ["b1f7dfe6-1991-4d18-9aa6-0f9147ecb22c", {label:"Блок D · смешанный", before:1, work:"Земляные работы", note:"Запись о работах общая для блоков D и E."}],
 ["ba1ce5f3-fb9e-479b-8206-114ab35ed516", {label:"Блок E · виллы", before:1, work:"Земляные работы", note:"Запись о работах общая для блоков D и E."}],
 [pandawaDreamVillage.id, {label:pandawaDreamVillage.name}]
]);
const constructionProfiles=new WeakMap();
function constructionGroups(rows,project,unit){
 let byProject=constructionProfiles.get(rows);
 if(!byProject){
  byProject=new Map();
  const {records}=projectFinanceIndex(rows);
  for(const stage of rows){
   if(stage.kind!=="stage")continue;
   const block=records.get(stage.data.block);
   if(block?.data.catalogExcluded==="Да")continue;
   const projectId=stage.data.project||block?.data.project;
   if(!projectId)continue;
   if(!byProject.has(projectId))byProject.set(projectId,[]);
   byProject.get(projectId).push(stage);
  }
  constructionProfiles.set(rows,byProject);
 }
 const grouped=new Map();
 const relevant=(byProject.get(project.id)||[]).filter(stage=>!unit||!stage.data.block||stage.data.block===unit.data.block);
 for(const stage of relevant){
  const key=stage.data.block||"";
  if(!grouped.has(key))grouped.set(key,[]);
  grouped.get(key).push(stage);
 }
 const {records}=projectFinanceIndex(rows);
 return [...grouped].map(([id,stages])=>{
  const sorted=stages.slice().sort((a,b)=>Number(a.data.number)-Number(b.data.number));
  const confirmed=sorted.filter(stage=>stage.data.status==="В работе");
  const current=confirmed.length?confirmed:sorted.filter(stage=>constructionKnownCurrent.has(stage.id)&&stage.data.status==="Не указан");
  return {id,label:records.get(id)?.data.name||"График проекта",stages:sorted,current};
 });
}
function ConstructionStageTrigger({project,rows,unit}){
 const [selected,setSelected]=C.useState(null);
 const blocks=rows.filter(row=>row.kind==="block"&&row.data.project===project.id&&row.data.catalogExcluded!=="Да");
 const base=projectConstructionBadge(project,blocks);
 const groups=constructionGroups(rows,project,unit);
 const current=groups.flatMap(group=>group.current);
 const known=current.length===1?current[0]:null;
 const unitBlock=unit&&blocks.find(block=>block.id===unit.data.block);
 const built=unitBlock?unitBlock.data.constructionStatus==="Достроено"||base.tone==="built":base.tone==="built";
 const label=built?"Построен":known&&(groups.length===1||unit)?"Этап "+known.data.number+" · "+(constructionKnownCurrent.get(known.id)||"В работе"):unit?"Этап строительства":base.label;
 const progress=[...constructionBlockProgress].flatMap(([id,brief])=>{
  if(!blocks.some(block=>block.id===id)||(unit&&unitBlock?.id!==id))return [];
  const group=groups.find(group=>group.id===id);
  const confirmed=group?.current.filter(stage=>stage.data.status==="В работе")||[];
  const confirmedText=confirmed.map(stage=>"Этап "+stage.data.number).join(" / ");
  const sourceText=brief.stage!=null?"Этап "+brief.stage+(brief.shared?" по работам":""):brief.before!=null?"Подготовка к этапу "+brief.before:"Этап уточняется";
  const recordedWork=confirmed.some(stage=>Number(stage.data.number)===brief.stage)?brief.work:null;
  const details=confirmed.length?confirmedText+" · "+(recordedWork||"В работе"):sourceText+(brief.work?" · "+brief.work:"");
  return [{id,brief,details,tone:brief.work||confirmed.length?"building":"unknown"}];
 });
 const active=progress.find(entry=>entry.id===selected);
 const displayed=active?groups.filter(group=>group.id===active.id):groups;
 const subject=unit?projectFinanceUnitLabel(unit):project.data.name;
 const statusButton=(id,tone,icon,text,accessibleLabel)=>n.jsxs("button",{
  type:"button",className:"project-status-chip "+tone,"aria-label":accessibleLabel,
  "aria-haspopup":"dialog",onClick:()=>setSelected(id),
  children:[n.jsx("span",{className:"project-status-chip-icon","aria-hidden":true,children:icon}),n.jsx("span",{className:"project-status-chip-label",children:text})]
 },id);
 const triggers=!built&&progress.length?progress.map(({id,brief,details,tone})=>{
  const displayLabel=brief.label.split(" · ")[0];
  const reportedStage=brief.shared?"Этап "+brief.stage+" по работам":"";
  const displayDetails=reportedStage&&details.startsWith(reportedStage)
   ?"Работы этапа "+brief.stage+(brief.work==="Кладка стен"?" · Стены":details.slice(reportedStage.length))
   :brief.shortWork?details.replace(brief.work,brief.shortWork):details;
  return statusButton(id,tone,tone==="building"?"◷":"○",displayLabel+" · "+displayDetails,brief.label+" — "+details);
 }):statusButton("all",built?"built":base.tone,built?"✓":base.icon,label,label+" — этапы строительства "+subject);
 return n.jsxs(n.Fragment,{children:[
  triggers,
  selected!==null&&n.jsx(P,{open:true,onOpenChange:value=>{if(!value)setSelected(null)},children:n.jsxs(K,{className:"construction-stages-dialog",children:[
   n.jsxs(I,{children:[n.jsx(Y,{children:"Этапы строительства · "+subject}),n.jsx(B,{children:unit?project.data.name+(unitBlock?" · "+unitBlock.data.name:""):active?active.brief.label:projectCompletionCaption(project,blocks)})]}),
   active&&n.jsxs("p",{className:"construction-stage-context",children:[
    n.jsx("strong",{children:active.details}),
    active.brief.shared&&n.jsx("span",{children:"Графа «Статус» даёт общую запись по апартаментам блоков A и B. В согласованном графике этап 3 отмечен выполненным."}),
    active.brief.note&&n.jsx("span",{children:active.brief.note}),
    active.brief.sourceUrl&&n.jsx("a",{className:"record-link",href:active.brief.sourceUrl,target:"_blank",rel:"noopener noreferrer",children:"Отчёт о строительстве ↗"})
   ]}),
   n.jsx("div",{className:"construction-stage-groups",children:displayed.length?displayed.map(group=>n.jsxs("section",{className:"construction-stage-group",children:[
    n.jsx("h3",{children:active?active.brief.label:group.label}),
    n.jsx("div",{className:"project-finance-table-scroll",children:n.jsxs("table",{className:"project-finance-table construction-stage-table",children:[
     n.jsx("thead",{children:n.jsx("tr",{children:["№","Этап","Статус","Срок по плану","Дата выполнения"].map(label=>n.jsx("th",{scope:"col",children:label},label))})}),
     n.jsx("tbody",{children:group.stages.map(stage=>{
      const data=stage.data,done=data.status==="Завершён",now=group.current.includes(stage),reported=!done&&Number(data.number)===active?.brief.stage;
      const work=now&&constructionKnownCurrent.has(stage.id)?n.jsxs(n.Fragment,{children:[n.jsx("strong",{children:constructionKnownCurrent.get(stage.id)}),n.jsx("span",{children:data.name})]}):data.name;
      return n.jsxs("tr",{className:now||reported?"current":"",children:[
       n.jsx("td",{children:data.number}),
       n.jsxs("td",{children:[work,data.constructionSourceConflict?n.jsx("small",{className:"construction-stage-source-conflict",children:data.constructionSourceConflict}):null]}),
       n.jsx("td",{children:n.jsx("span",{className:"construction-row-status "+(done?"done":now||reported?"current":""),children:done?"✓ Выполнен":now?"Текущий этап":reported?"По сводке работ":data.status==="Не начат"?"Не начат":"Нет отметки"})}),
       n.jsx("td",{children:data.plannedPeriodText||constructionDateText(data.plannedDate)}),
       n.jsx("td",{children:done?constructionDateText(data.completedDate):"—"})
      ]},stage.id);
     })})
    ]})})
   ]},group.id)):n.jsx("p",{children:built?"Проект построен. Поэтапных сведений для этого объекта в Портфеле пока нет.":"Поэтапных сведений для этого объекта в Портфеле пока нет."})}),
   n.jsx("a",{className:"record-link",href:"https://docs.google.com/spreadsheets/d/1HmjiBGjnOQLYL65qF93t79wG5p7Z6vr7/edit",target:"_blank",rel:"noopener noreferrer",children:"Источник · График строительства ↗"})
  ]})})
 ]});
}
function projectChronologicalKey(project,blocks){const relevant=blocks.filter(b=>b.data.project===project.id),own=String(project.data.constructionCompletionText||"").trim(),texts=own?[own]:relevant.map(b=>String(b.data.constructionCompletionText||"")),dates=[];for(const text of texts){let m;const days=/\b(\d{2})\.(\d{2})\.(20\d{2})\b/g;while((m=days.exec(text)))dates.push(m[3]+"-"+m[2]+"-"+m[1]);const quarters=/\b(IV|III|II|I)\s*квартал\s*(20\d{2})/g;while((m=quarters.exec(text)))dates.push(m[2]+"-"+({I:"03-31",II:"06-30",III:"09-30",IV:"12-31"}[m[1]]))}return {group:project.data.recordType==="Исторический"?3:projectConstructionBadge(project,blocks).tone==="built"?0:dates.length?1:2,date:dates.sort().at(-1)||"9999-12-31"}}function compareProjectsChronologically(a,b,blocks){const x=projectChronologicalKey(a,blocks),y=projectChronologicalKey(b,blocks);return x.group-y.group||x.date.localeCompare(y.date)||String(a.data.name).localeCompare(String(b.data.name),"ru",{numeric:true})||a.id.localeCompare(b.id)}function projectCompletionCaption(project,blocks){const own=String(project.data.constructionCompletionText||"").trim();if(own)return "Дата окончания строительства: "+own;const relevant=blocks.filter(b=>b.data.project===project.id),dated=relevant.filter(b=>String(b.data.constructionCompletionText||"").trim());if(dated.length){const values=[...new Set(dated.map(b=>String(b.data.constructionCompletionText).trim()))];if(values.length===1&&dated.length===relevant.length)return "Дата окончания строительства: "+values[0];return "Дата окончания строительства: "+relevant.map(b=>String(b.data.name||b.data.type||"Блок")+" — "+(String(b.data.constructionCompletionText||"").trim()||"нет сведений")).join("; ")}return project.data.constructionStatus==="Достроено"?"Дата окончания строительства: не указана (строительство завершено)":"Дата окончания строительства: не указана"}function portfolioProjectCount(projects,blocks){
 const grouped=new Set(["b6f0b021-e5b0-40c3-9b90-7b21c6b915d6","ebdb6b9e-218b-4da6-9479-eb009051a456"]);
 const villageActive=blocks.some(block=>block.id===pandawaDreamVillage.id&&block.data.project===pandawaDreamVillage.projectId&&block.data.catalogExcluded!=="Да");
 if(villageActive)grouped.add(pandawaDreamVillage.projectId);
 return projects.reduce((count,project)=>count+(grouped.has(project.id)?2:1),0);
}
function orderedPortfolioProjects(projects,blocks){
 const ordered=projects.slice().sort((a,b)=>compareProjectsChronologically(a,b,blocks));
 const arcadeIndex=ordered.findIndex(project=>project.id==="29cd54fb-eaeb-4cf2-9320-2e685395e313");
 const dreamIndex=ordered.findIndex(project=>project.id==="72dece04-8cba-44e5-8cb2-c88a7cc15354");
 if(arcadeIndex<0||dreamIndex<0||arcadeIndex===dreamIndex+1)return ordered;
 const [arcade]=ordered.splice(arcadeIndex,1);
 ordered.splice(dreamIndex+(arcadeIndex>dreamIndex?1:0),0,arcade);
 return ordered;
}
function isSoldUnit(unit){
 return unit.data.status==="Продан";
}
function portfolioResoldUnits(rows,units){
 const {dealsByUnit}=projectFinanceIndex(rows);
 const history=sourceFinanceSummaryRecord(rows)?.data.verifiedResaleHistory;
 const verifiedUnits=history?.schemaVersion===1&&history.coverage==="verified_lower_bound"?history.byUnit:null;
 return units.filter(unit=>Boolean(verifiedUnits?.[unit.id])||(dealsByUnit.get(unit.id)||[]).some(deal=>
  deal.data.saleType==="Перепродажа инвестора"&&["Действует","Завершена"].includes(deal.data.status)&&
  saleSignatureDate(deal)&&deal.data.contractDocument&&Number(deal.data.price)>0));
}
function portfolioUnitSales(rows,units){
 const resaleHistory=portfolioResoldUnits(rows,units);
 const resoldIds=new Set(resaleHistory.map(unit=>unit.id));
 const primary=units.filter(unit=>isSoldUnit(unit)&&!resoldIds.has(unit.id));
 const resold=resaleHistory.filter(isSoldUnit);
 const listed=units.filter(unit=>unit.data.status==="Перепродажа");
 return {primary,resold,listed,resaleHistory};
}
function statusSummaryLabel(status){
 if(status==="Продан")return "Продано первично";
 if(status==="Перепродажа")return "Выставлено на перепродажу";
 if(status==="Свободен")return "Свободно";
 return aT(status);
}
function unitStatusCounts(units){
 const counts=new Map();
 for(const unit of units){
  const status=unitDisplayStatus(unit)||"Не определён";
  counts.set(status,(counts.get(status)||0)+1);
 }
 return ["Продан","Свободен","Перепродажа","Бронь","Резерв владельцев","Предварительная бронь","Резерв под перевложение","Резерв","Не определён"]
  .filter(status=>counts.get(status)).map(status=>({status,count:counts.get(status)}));
}
function unitStatusLegend(units,rows){
 const {primary,resold}=portfolioUnitSales(rows,units);
 const counts=unitStatusCounts(units).map(entry=>entry.status==="Продан"?{...entry,count:primary.length}:entry).filter(entry=>entry.count>0);
 return counts.length||resold.length?n.jsxs("div",{className:"unit-legend","aria-label":"Статусы юнитов",children:[
  ...counts.map(({status,count})=>n.jsxs("span",{className:"badge unit-status "+az(status),children:[statusSummaryLabel(status)," · ",count]},status)),
  resold.length>0&&n.jsxs("span",{className:"badge unit-status resale-history",children:["Перепродано · ",resold.length]})
 ]}):null;
}
function inventoryCounts(catalogCount,projects){
 const plannedVillaCount=projects.reduce((count,project)=>{
  const {plannedVillaCount,catalogExcluded,recordType}=project.data;
  return catalogExcluded!=="Да"&&recordType!=="Исторический"&&Number.isSafeInteger(plannedVillaCount)&&plannedVillaCount>0
   ?count+plannedVillaCount:count;
 },0);
 return {
  total:catalogCount+plannedVillaCount,
  note:plannedVillaCount?g(catalogCount)+" в каталоге · "+russianCount(plannedVillaCount,"вилла","виллы","вилл")+" ещё не в продаже":""
 };
}
function OverviewInventory({units,projects,blocks,clients}){
 const {total,note}=inventoryCounts(units.length,projects);
 return n.jsxs("section",{className:"panel overview-inventory"+(note?" includes-plan":""),"aria-labelledby":"overview-inventory-title",children:[
  n.jsx("h2",{id:"overview-inventory-title",children:note?"Юниты с учётом плана":"Юниты в базе"}),
  n.jsx("strong",{children:g(total)}),
  note&&n.jsx("p",{className:"overview-inventory-note",children:note}),
  n.jsxs("dl",{className:"overview-inventory-breakdown",children:[
   n.jsxs("div",{children:[n.jsx("dt",{children:"Проекты"}),n.jsx("dd",{children:g(portfolioProjectCount(projects,blocks))})]}),
   n.jsxs("div",{children:[n.jsx("dt",{children:"Клиенты"}),n.jsx("dd",{children:g(clients.length)})]})
  ]})
 ]});
}
function overviewInventoryByProject(units,projects,blocks){
 const blockById=new Map(blocks.map(block=>[block.id,block]));
 const unitsByProject=new Map();
 for(const unit of units){
  const parent=unit.data.project||blockById.get(unit.data.block)?.data.project;
  if(!unitsByProject.has(parent))unitsByProject.set(parent,[]);
  unitsByProject.get(parent).push(unit);
 }
 const entries=projects.flatMap(project=>{
  const available=unitsByProject.get(project.id)||[];
  const planned=inventoryCounts(0,[project]).total;
  const parent={id:project.id,label:portfolioProjectDisplayName(project),count:available.length,planned,archived:project.data.recordType==="Исторический"};
  if(parent.archived)return [parent];
  const split=(id,label,subset)=>({id,label,count:subset.length,planned:0});
  if(project.id==="b6f0b021-e5b0-40c3-9b90-7b21c6b915d6"){
   const parts=blocks.filter(block=>block.data.project===project.id&&/^U Villas [12]$/.test(block.data.name));
   if(parts.length===2){
    const inGroup=available.filter(unit=>parts.some(part=>part.id===unit.data.block));
    if(inGroup.length===available.length)return parts.map(part=>split(part.id,part.data.name,available.filter(unit=>unit.data.block===part.id)));
   }
  }
  if(project.id==="ebdb6b9e-218b-4da6-9479-eb009051a456"){
   const coastal=available.filter(unit=>unit.data.block==="790c9ace-5fde-40d6-9e2f-19654e787e27");
   return [{...parent,label:"XO Nusa Dua",count:available.length-coastal.length},split("coastal","Coastal Village",coastal)];
  }
  if(project.id===pandawaDreamVillage.projectId&&blocks.some(block=>block.id===pandawaDreamVillage.id)){
   const villas=available.filter(unit=>unit.data.block===pandawaDreamVillage.id);
   return [{...parent,count:available.length-villas.length},split(pandawaDreamVillage.id,"Pandawa Dream Village",villas)];
  }
  return [parent];
 });
 const unassigned=units.length-entries.reduce((sum,item)=>sum+item.count,0);
 if(unassigned>0)entries.push({id:"unassigned",label:"Без проекта",count:unassigned,planned:0});
 return entries;
}
function OverviewProjectInventory({units,projects,blocks}){
 const items=overviewInventoryByProject(units,orderedPortfolioProjects(projects,blocks),blocks);
 return n.jsxs("section",{className:"panel overview-project-inventory","aria-labelledby":"overview-project-inventory-title",children:[
  n.jsx("h2",{id:"overview-project-inventory-title",children:"Юниты по проектам"}),
  n.jsx("dl",{className:"overview-project-counts",children:items.map(item=>n.jsxs("div",{children:[
   n.jsx("dt",{children:item.label}),
   n.jsxs("dd",{children:[item.archived&&item.count===0?"Архив":g(item.count),item.planned>0&&n.jsx("small",{children:"+"+g(item.planned)+" в плане"})]})
  ]},item.id))})
 ]});
}
function PortfolioInventorySummary({rows,units,projects,blocks}){
 const {total,note}=inventoryCounts(units.length,projects);
 const {primary,resold,listed,resaleHistory}=portfolioUnitSales(rows,units);
 const countOfStatus=status=>units.filter(unit=>unitDisplayStatus(unit)===status).length;
 const metrics=[
  ["Всего юнитов",total,"all",note],
  ["Продано первично",primary.length,"sold","По текущим статусам и истории сделок"],
  ["Перепродано",resold.length,"resale-contract","Текущий статус «Продан»"],
  ["Бронь оплачена",countOfStatus("Бронь"),"booked"],
  [aI("Резерв под перевложение"),countOfStatus("Резерв под перевложение"),"transfer-reserved"],
  [aI("Резерв владельцев"),countOfStatus("Резерв владельцев"),"reserved"],
  ["Предварительная бронь",countOfStatus("Предварительная бронь"),"booked"],
  ["Свободно",countOfStatus("Свободен"),"available","Первичная продажа девелопера"],
  ["Выставлено на перепродажу",listed.length,"resale"],
  [aI("Резерв"),countOfStatus("Резерв"),"reserved"],
  ["Статус не определён",units.filter(unitSaleStatusPending).length,"unknown"]
 ];
 return n.jsxs("section",{className:"portfolio-unit-summary","aria-label":"Сводка юнитов по всем проектам",children:[
  n.jsxs("div",{className:"portfolio-summary-caption",children:["По всем проектам · ",russianCount(portfolioProjectCount(projects,blocks),"проект","проекта","проектов")]}),
  n.jsx("div",{className:"portfolio-summary-items",children:metrics.filter(([,count])=>count>0).map(([label,count,tone,note])=>n.jsxs("div",{
   className:"portfolio-summary-item "+tone,children:[n.jsx("span",{children:label}),n.jsx("strong",{children:g(count)}),note&&n.jsx("small",{className:"portfolio-summary-note",children:note})]
  },label))}),
  resaleHistory.length>0&&n.jsx("p",{className:"portfolio-summary-note",children:"Подтверждённые перепродажи за всё время · "+g(resaleHistory.length)}),
  n.jsx(ProjectPendingStatusDetails,{units,rows}),n.jsx(InventoryVerification,{rows,units}),catalogUpdateCaption([...projects,...blocks,...units])
 ]});
}
function unitSaleStatusPending(e){
 return !["Продан","Перепродажа","Свободен","Бронь","Резерв","Резерв под перевложение","Резерв владельцев","Предварительная бронь"].includes(unitDisplayStatus(e));
}
function ProjectPendingStatusDetails({units,rows}){
 const {records}=projectFinanceIndex(rows), groups=new Map();
 for(const unit of units.filter(unitSaleStatusPending)){
  const block=records.get(unit.data.block);
  const project=records.get(unit.data.project||block?.data.project);
  const projectName=project?portfolioProjectDisplayName(project):"Проект не указан";
  const label=[projectName,block?.data.name].filter(Boolean).join(" · ");
  const group=groups.get(label)||[];
  group.push(unit);
  groups.set(label,group);
 }
 if(!groups.size)return null;
 return n.jsxs("details",{className:"project-reserve-details",children:[
  n.jsx("summary",{children:"Юниты без подтверждённого статуса"}),
  ...[...groups].sort(([left],[right])=>left.localeCompare(right,"ru")).map(([label,entries])=>n.jsxs("details",{children:[
   n.jsxs("summary",{children:[label," · ",entries.length]}),
   n.jsx("p",{children:entries.slice().sort((left,right)=>String(left.data.name).localeCompare(String(right.data.name),"ru",{numeric:true})||Number(left.data.floor||0)-Number(right.data.floor||0)).map(unit=>String(unit.data.name)+(unit.data.floor?" (этаж "+unit.data.floor+")":"")).join(", ")})
  ]},label))
 ]});
}

function ProjectUnitStatusSummary({project,units,rows}){
 if(project.id!=="ebdb6b9e-218b-4da6-9479-eb009051a456")return unitStatusLegend(units,rows);
 const {records}=projectFinanceIndex(rows);
 const agreement=wholeHotelAgreementRows(rows).find(row=>row.data.project===project.id&&row.data.contractNumber==="1911XPPANDA/2026");
 const coastal=units.filter(unit=>unit.data.block==="790c9ace-5fde-40d6-9e2f-19654e787e27");
 const coastalIds=new Set(coastal.map(unit=>unit.id));
 const apartments=units.filter(unit=>!coastalIds.has(unit.id));
 const agreementIds=new Set((agreement?.data.allocations||[]).map(entry=>entry.unit));
 const allUnderAgreement=apartments.length>0&&apartments.every(unit=>isSoldUnit(unit)&&agreementIds.has(unit.id));
 const buyer=allUnderAgreement?records.get(agreement.data.client)?.data.name:"";
 const sections=[
  {label:"XO Nusa Dua",items:apartments,count:russianCount(apartments.length,"апартамент","апартамента","апартаментов"),buyer},
  {label:"Coastal Village",items:coastal,count:russianCount(coastal.length,"вилла","виллы","вилл")}
 ];
 return n.jsx("div",{className:"project-unit-status-groups",children:sections.filter(section=>section.items.length).map(section=>n.jsxs("section",{
  className:"project-unit-status-group",children:[
   n.jsxs("div",{className:"project-unit-status-heading",children:[n.jsx("strong",{children:section.label}),n.jsx("span",{children:section.count})]}),
   unitStatusLegend(section.items,rows),
   section.buyer&&n.jsx("p",{className:"project-unit-status-buyer",children:"Покупатель по общему договору — "+section.buyer})
  ]
 },section.label))});
}
function cardSaleInfo(unit){
 const offer=cardOffer(unit);
 if(unit.data.status==="Свободен"&&offer!==null)return {listingPrice:offer,label:"Цена предложения"};
 const shared=wholeHotelUnitAgreement(z,unit);if(shared)return{allocatedPrice:Number(shared.allocation.price),label:"Цена по общему договору"};let primary=firstUnitSale(z,unit.id);if(primary.deal)return{deal:primary.deal,label:"Цена первичной продажи"};if(primary.ambiguous)return{ambiguous:true,label:"Цена по сделке"};let sales=z.filter(r=>r.kind==="deal"&&r.data.unit===unit.id&&["Действует","Завершена"].includes(r.data.status));return sales.length===1?{deal:sales[0],label:"Цена по сделке"}:{ambiguous:sales.length>1,label:"Цена по сделке"}}function cardOffer(unit){const value=unit.data.price;return ["Свободен","Резерв","Перепродажа"].includes(unit.data.status)&&value!==""&&value!=null&&Number.isFinite(Number(value))?Number(value):null}function a$(e){const info=cardSaleInfo(e),fixedPrice=info.listingPrice??info.allocatedPrice;if(fixedPrice!=null)return g(fixedPrice)+" USD";let value=info.deal?.data.price;if(info.deal&&value!==""&&value!=null&&Number.isFinite(Number(value)))return g(Number(value))+" USD";if(info.ambiguous)return "Несколько сделок — см. историю";let offer=cardOffer(e);return offer!==null?g(offer)+" USD":"Не указана"}function a_(e){let info=cardSaleInfo(e),offer=cardOffer(e);return["Продан","Перепродажа"].includes(String(e.data.status))||info.allocatedPrice!=null||info.deal||offer!==null?n.jsxs("span",{className:"unit-sale-price",children:[n.jsx("span",{children:info.allocatedPrice!=null||info.deal||info.ambiguous||offer===null?info.label:e.data.status==="Перепродажа"?"Цена предложения на перепродажу":"Цена предложения"}),n.jsx("b",{children:a$(e)})]}):null}function aM(){if(A==="overview"&&hasSourceFinanceSummary(z))return null;let e=[...new Set(au.map(e=>N(z,e)))].sort();return(0,n.jsxs)("div",{className:"panel",children:[(0,n.jsx)("div",{className:"panel-heading",children:(0,n.jsxs)("div",{children:[(0,n.jsx)("h2",{children:"Поступления по месяцам"}),(0,n.jsx)("p",{children:"Неоплаченные остатки по действующим сделкам \xb7 USD"})]})}),au.length?(0,n.jsxs)(e2,{children:[(0,n.jsx)(e5,{children:(0,n.jsxs)(e4,{children:[(0,n.jsx)(e6,{children:"Статус платежа"}),e.map(e=>(0,n.jsx)(e6,{children:w(e)},e)),(0,n.jsx)(e6,{children:"Итого"})]})}),(0,n.jsx)(e3,{children:[!1,!0].map(a=>(0,n.jsx)(aJ,{out:a,months:e,payments:au,rows:z},String(a)))})]}):(0,n.jsxs)(e7,{children:[(0,n.jsx)(at,{children:"Прогноз появится из графиков платежей"}),(0,n.jsx)(an,{children:"Создайте действующую сделку и добавьте платежи с датами или этапами."}),(0,n.jsxs)(F,{variant:"outline",onClick:()=>eZ("deals"),children:["Перейти к сделкам",(0,n.jsx)(ep.A,{})]})]})]})}return(0,n.jsxs)(eL,{children:[(0,n.jsxs)(eF,{children:[(0,n.jsx)(eE,{children:(0,n.jsxs)("div",{className:"brand",children:[(0,n.jsx)("span",{className:"brand-mark",children:(0,n.jsx)(Q.A,{})}),(0,n.jsxs)("div",{children:["Портфель ",(0,n.jsx)("b",{children:"2.0"}),(0,n.jsx)("small",{children:"Девелоперские проекты"})]})]})}),(0,n.jsxs)(eI,{children:[(0,n.jsx)("p",{className:"nav-caption",children:"РАБОЧЕЕ ПРОСТРАНСТВО"}),n.jsxs(eY,{children:[n.jsx(SearchNavButton,{active:A==="unit-search",onSelect:()=>{
 if(A!=="unit-search")eZ("unit-search");
 else document.getElementById("portfolio-client-search")?.focus();
}}),...primaryWorkspaceSections.map(renderWorkspaceNavItem)]}),
 n.jsxs("details",{className:"workspace-secondary-nav",open:secondaryWorkspaceSections.some(([section])=>section===A),children:[
  n.jsxs("summary",{children:[n.jsx(ep.A,{size:14,"aria-hidden":true}),"Дополнительные разделы"]}),
  n.jsx(eY,{children:secondaryWorkspaceSections.map(renderWorkspaceNavItem)})
 ]})
]}),(0,n.jsxs)(eK,{children:[(0,n.jsx)(F,{variant:"ghost",onClick:async()=>{await (0,H.wx)().auth.signOut(),window.location.assign((0,H.X4)("/login/"))},children:"Выйти"}),(0,n.jsxs)("div",{className:"sidebar-note",children:["Отдельная база 2.0",(0,n.jsx)("small",{children:"Текущий каталог сохранён"}),(0,n.jsxs)("a",{href:"http://127.0.0.1:5173/",target:"_blank",rel:"noreferrer",children:["Открыть версию 1 ",(0,n.jsx)(en.A,{size:14})]})]}),(0,n.jsxs)("div",{className:"profile",children:[(0,n.jsx)("span",{children:"В"}),(0,n.jsxs)("div",{children:[G,(0,n.jsx)("small",{children:"Локальное рабочее пространство"})]})]})]})]}),(0,n.jsxs)(eR,{children:[(0,n.jsxs)("header",{className:"topbar",children:[(0,n.jsxs)("div",{children:[(0,n.jsx)(eP,{}),(0,n.jsx)("span",{children:"Рабочее пространство"}),(0,n.jsx)(ep.A,{size:14}),(0,n.jsx)("strong",{children:aR.find(e=>e[0]===A)?.[1]})]}),(0,n.jsx)(F,{variant:"ghost",size:"icon","aria-label":"Обновить данные",onClick:()=>void eX(),children:(0,n.jsx)(ex.A,{size:17})})]}),(0,n.jsxs)("main",{className:A==="stage-tracker"?"workspace st-workspace":A==="stage-payments"?"workspace workspace-payment-plan":A==="unit-search"?"workspace workspace-client-search":A==="overview"?"workspace overview-workspace":"workspace",children:[(0,n.jsxs)("div",{className:A==="overview"?"page-heading overview-heading":"page-heading",children:[(0,n.jsxs)("div",{children:[(0,n.jsxs)("p",{className:"eyebrow",children:["ПОРТФЕЛЬ / ",String(aR.findIndex(e=>e[0]===A)+1).padStart(2,"0")]}),(0,n.jsx)("h1",{children:aR.find(e=>e[0]===A)?.[1]}),(0,n.jsx)("p",{children:aK[A]})]}),et&&(0,n.jsxs)(F,{disabled:M||!!R,onClick:()=>eH(et),children:[(0,n.jsx)(eu.A,{}),"Добавить: ",x[et].toLowerCase()]})]}),R&&z.length===0?(0,n.jsxs)("div",{className:"notice error",role:"alert",children:[R,J?(0,n.jsx)("a",{className:"button-link",href:(0,H.X4)("/login/"),target:"_top",children:"Войти в систему"}):(0,n.jsx)(F,{variant:"outline",onClick:()=>void eX(),children:"Повторить"})]}):M&&z.length===0?(0,n.jsxs)("div",{className:"loading",children:[(0,n.jsx)(ej.A,{className:"animate-spin"}),"Подключаемся к рабочей базе… При временном сбое программа автоматически повторит запрос."]}):(0,n.jsxs)(n.Fragment,{children:[R&&(0,n.jsxs)("div",{className:"notice error",role:"alert",children:["Нет свежего подключения к базе. Показаны ранее загруженные данные; сохранение временно недоступно. ",R,(0,n.jsx)(F,{variant:"outline",disabled:M,onClick:()=>void eX(),children:M?"Подключаемся…":"Обновить подключение"})]}),"unit-search"===A&&renderClientUnitSearch(),"overview"===A&&(0,n.jsxs)(n.Fragment,{children:[n.jsxs("div",{className:"overview-highlights",children:[n.jsx(OverviewMonthlyReceipts,{rows:z}),n.jsx(OverviewAnnualPayments,{rows:z})]}),n.jsx(SourceFinanceSummary,{rows:z}),n.jsxs("div",{className:"overview-inventory-grid",children:[n.jsx(OverviewInventory,{units:e1("unit"),projects:e1("project"),blocks:e1("block"),clients:e1("client")}),n.jsx(OverviewProjectInventory,{units:e1("unit"),projects:e1("project"),blocks:e1("block")})]}),!hasSourceFinanceSummary(z)&&(0,n.jsxs)("div",{className:"metrics",children:[(0,n.jsx)(aq,{label:"Ожидаемые поступления",value:g(ao(am)),note:"USD \xb7 действующие сделки"}),(0,n.jsx)(aq,{label:"Получено",value:g(e1("receipt").filter(e=>{let a;return a=z.find(a=>"payment"===a.kind&&a.id===e.data.payment),av(z.find(e=>"deal"===e.kind&&e.id===a?.data.deal))&&"Подтверждено"===e.data.status&&(!e.data.method||"Деньги"===e.data.method||"Зачёт"===e.data.method&&budgetResaleReceipt(e))}).reduce((e,a)=>e+budgetAmount(a),0)),note:"USD \xb7 оплаты продаж компании"})]}),aM()]}),"projects"===A&&(0,n.jsxs)(n.Fragment,{children:[n.jsx(PortfolioInventorySummary,{rows:z,units:e1("unit"),projects:e1("project"),blocks:e1("block")}),e1("project").length?orderedPortfolioProjects(e1("project"),e1("block")).filter(e=>!es||projectClientSearchText(e,z).includes(es.toLowerCase())).map(e=>{let t;const numberedGrid=e.id==="ebdb6b9e-218b-4da6-9479-eb009051a456",projectUnits=e1("unit").filter(u=>eQ(u)===e.id),inventory=inventoryCounts(projectUnits.length,[e]);return"Исторический"===e.data.recordType?(0,n.jsx)(aP,{project:e,rows:z,query:es,onSelect:e=>"project"===e.kind?a(e.id):eN(e),onAdd:()=>eH("historicalUnit",void 0,{project:e.id}),onReviewSaved:applyManualReviewRecord},e.id):(0,n.jsxs)("section",{className:"panel project-panel",children:[(0,n.jsxs)("div",{className:"panel-heading",children:[(0,n.jsxs)("div",{className:"project-title",children:[(0,n.jsx)("button",{className:"project-toggle","aria-label":(p.has(e.id)?"Свернуть ":"Развернуть ")+e.data.name,"aria-expanded":p.has(e.id),"aria-controls":"project-content-"+e.id,onClick:()=>v(a=>{let t=new Set(a);return t.has(e.id)?t.delete(e.id):t.add(e.id),t}),children:(0,n.jsx)(ep.A,{size:22})}),(0,n.jsx)("span",{className:"project-icon",children:(0,n.jsx)(Q.A,{})}),(0,n.jsxs)("div",{children:[(0,n.jsxs)("div",{className:"project-name-status",children:[(0,n.jsx)("button",{onClick:()=>a(e.id),children:(0,n.jsx)("h2",{children:portfolioProjectDisplayName(e)})}),n.jsx(ConstructionStageTrigger,{project:e,rows:z})]}),(0,n.jsxs)("p",{children:[projectLocationLink(e)," \xb7 ","Виллы без блоков"===e.data.structure?"Комплекс вилл":russianCount(e1("block").filter(a=>a.data.project===e.id).length,"блок","блока","блоков")," \xb7 ",russianCount(inventory.total,"юнит","юнита","юнитов"),inventory.note?" с учётом плана":""]}),inventory.note&&n.jsx("p",{className:"project-catalog-summary",children:inventory.note}),(0,n.jsx)("p",{className:"project-completion-caption",children:projectCompletionCaption(e,e1("block"))}),e.data.catalogSummary&&n.jsx("p",{className:"project-catalog-summary",children:e.data.catalogSummary}),n.jsx(RecordManualReviewButton,{project:e,rows:z,onSaved:applyManualReviewRecord})]})]}),(0,n.jsxs)("div",{className:"toolbar-actions",children:[(0,n.jsxs)(F,{variant:"outline",onClick:()=>a(e.id),children:[(0,n.jsx)(ea.A,{}),"О проекте и документы"]})]})]}),n.jsx(ProjectFinancePilot,{project:e,units:projectUnits,rows:z,onSelect:eN}),n.jsx(WholeHotelProjectAgreements,{project:e,rows:z}),(0,n.jsxs)("div",{className:"project-aligned-content project-card-scale-scope",id:"project-content-"+e.id,hidden:!p.has(e.id),style:{"--project-unit-card-scale":unitCardScale/100},children:[n.jsx(ProjectUnitStatusSummary,{project:e,units:projectUnits,rows:z}),e.id==="72dece04-8cba-44e5-8cb2-c88a7cc15354"&&n.jsx(MelastiExcludedInventory,{project:e,rows:z,refresh:eX,unavailable:M||!!R}),renderProjectSiteplan(e,e1("unit").filter(u=>eQ(u)===e.id),eN,az,aT,u=>n.jsxs("button",{className:"unit-tile "+az(unitDisplayStatus(u)),onClick:()=>eN(u),children:[n.jsx("strong",{children:/^Вилла\s/i.test(u.data.name)?u.data.name:"Вилла "+u.data.name}),n.jsxs("span",{children:[livingAreaDisplay(u),Number(u.data.bedrooms)>0?` · ${u.data.bedrooms} сп.`:""]}),n.jsx("span",{className:"badge unit-status "+az(unitDisplayStatus(u)),children:aT(unitDisplayStatus(u))}),a_(u),n.jsxs("span",{className:"unit-sale-price",style:{borderTop:"none",paddingTop:0,marginTop:8},children:[n.jsx("span",{children:u.data.sourceClientStatus==="Перенос в процессе"?"Планируемый перенос":"Клиент по источнику"}),n.jsx("small",{className:"source-client",style:{margin:0},children:u.data.clientNameSource||"—"})]})]},u.id),()=>aA(e1("unit").filter(u=>eQ(u)===e.id),"unit"),n.jsxs(n.Fragment,{children:["Виллы без блоков"===e.data.structure&&(t=e1("unit").filter(a=>!a.data.block&&a.data.project===e.id).sort((a,b)=>spatialY(a)-spatialY(b)||spatialX(a)-spatialX(b)),(0,n.jsx)("div",{className:"block-body",children:(0,n.jsxs)(ai,{defaultValue:"grid",className:"unit-card-view-tabs",children:[n.jsxs(UnitCardViewHeader,{scaleControl,children:[(0,n.jsxs)(ad,{value:"grid",children:[(0,n.jsx)(em.A,{size:15}),"Шахматка"]}),(0,n.jsxs)(ad,{value:"list",children:[(0,n.jsx)(eh.A,{size:15}),"Список вилл"]})]}),(0,n.jsxs)(ac,{value:"grid",className:"unit-card-grid-panel",children:[(0,n.jsx)("div",{className:"unit-scroll",children:(0,n.jsx)("div",{className:"unit-grid",style:{gridTemplateColumns:`repeat(${spatialColumns(t)}, var(--project-scaled-card-width,var(--unit-card-width)))`},children:t.map(e=>(0,n.jsxs)("button",{className:"unit-tile "+az(unitDisplayStatus(e)),style:{gridColumn:spatialX(e),gridRow:spatialY(e)},onClick:()=>eN(e),children:[(0,n.jsx)("strong",{children:unitCardHeading(e)}),(0,n.jsxs)("span",{children:[livingAreaDisplay(e),Number(e.data.bedrooms)>0?` \xb7 ${e.data.bedrooms} сп.`:""]}),(0,n.jsx)("span",{className:"badge unit-status "+az(unitDisplayStatus(e)),children:aT(unitDisplayStatus(e))}),a_(e),(0,n.jsxs)("span",{className:"unit-sale-price",style:{borderTop:"none",paddingTop:0,marginTop:8},children:[(0,n.jsx)("span",{children:e.data.sourceClientStatus==="Перенос в процессе"?"Планируемый перенос":"Клиент по источнику"}),(0,n.jsx)("small",{className:"source-client",style:{margin:0},children:e.data.clientNameSource||"—"})]})]},e.id))})}),!t.length&&(0,n.jsx)("p",{className:"muted-note",children:"Добавьте первую виллу комплекса."})]}),(0,n.jsx)(ac,{value:"list",children:aA(t,"unit")})]})})),ae(e.id).map(e=>(0,n.jsxs)("details",{className:"block",children:[(0,n.jsxs)("summary",{children:[(0,n.jsx)(ep.A,{size:18}),(0,n.jsx)("strong",{children:e.data.name}),(0,n.jsx)("span",{children:e.data.type}),(0,n.jsxs)("span",{className:"badge",children:[russianCount(e1("unit").filter(a=>a.data.block===e.id).length,"юнит","юнита","юнитов")]})]}),(0,n.jsxs)("div",{className:"block-body",children:[(0,n.jsxs)("div",{className:"toolbar",children:[(0,n.jsxs)(F,{variant:"ghost",onClick:()=>eH("block",e),children:[(0,n.jsx)(D.A,{}),"Изменить блок"]}),(0,n.jsxs)(F,{variant:"outline",onClick:()=>eH("unit",void 0,{block:e.id,type:"Виллы"===e.data.type?"Вилла":"Апартаменты",positionX:e1("unit").filter(a=>a.data.block===e.id).length+1}),children:[(0,n.jsx)(eu.A,{}),"Юнит"]})]}),(0,n.jsxs)(ai,{defaultValue:"grid",className:"unit-card-view-tabs",children:[n.jsxs(UnitCardViewHeader,{scaleControl,children:[(0,n.jsxs)(ad,{value:"grid",children:[(0,n.jsx)(em.A,{size:15}),"Шахматка"]}),(0,n.jsxs)(ad,{value:"table",children:[(0,n.jsx)(eh.A,{size:15}),"Список"]})]}),(0,n.jsxs)(ac,{value:"grid",className:"unit-card-grid-panel",children:[[...new Set(e1("unit").filter(a=>a.data.block===e.id).map(e=>spatialFloor(e)))].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true})).map(a=>{let t="Виллы"===e.data.type?"div":"details";const units=e1("unit").filter(unit=>unit.data.block===e.id&&spatialFloor(unit)===a);if(numberedGrid)units.sort((left,right)=>String(left.data.name).localeCompare(String(right.data.name),"ru",{numeric:true}));return(0,n.jsxs)(t,{className:"floor",children:["Виллы"!==e.data.type&&(0,n.jsxs)("summary",{children:[(0,n.jsx)(ep.A,{size:20}),(0,n.jsx)("h3",{children:a?`${/^\d+[–-]\d+$/.test(a)?"Этажи":"Этаж"} ${a}`:"Юниты без привязки к этажу"})]}),(0,n.jsx)("div",{className:"unit-scroll",children:(0,n.jsxs)("div",{className:numberedGrid?"unit-grid numbered-unit-grid":"unit-grid",style:numberedGrid?undefined:{gridTemplateColumns:`repeat(${spatialColumns(units)}, var(--project-scaled-card-width,var(--unit-card-width)))`},children:[!numberedGrid&&"Коридор (7 колонок)"===e.data.layout&&!e1("unit").some(u=>u.data.block===e.id&&spatialUnitLayout[u.id])&&(0,n.jsxs)("div",{className:"floor-corridor",style:{gridColumn:"1 / 7",gridRow:2},children:[(0,n.jsx)("span",{children:"Лифт / лестница"}),(0,n.jsx)("span",{children:"Коридор"})]}),units.map(e=>{
 const agreement=wholeHotelUnitAgreement(z,e),deal=e1("deal").find(row=>row.data.unit===e.id&&row.data.status==="Действует");
 return renderUnitTile(e,{
  style:numberedGrid?undefined:{gridColumn:spatialX(e),gridRow:spatialY(e)},
  personLabel:agreement||deal?(e.data.status==="Свободен"?"Клиент по договору":"Текущий владелец"):unitDisplayStatus(e)==="Предварительная бронь"?"Бронь на имя":e.data.sourceClientStatus==="Перенос в процессе"?"Планируемый перенос":"Клиент по шахматке",
  personName:agreement?eG(agreement.agreement.data.client):deal?eG(deal.data.client):e.data.clientNameSource
 });
})]})})]},a)}),!e1("unit").some(a=>a.data.block===e.id)&&(0,n.jsx)("p",{className:"muted-note",children:"Добавьте юниты и задайте их ряд и колонку на схеме."})]}),(0,n.jsx)(ac,{value:"table",children:aA(e1("unit").filter(a=>a.data.block===e.id),"unit")})]})]})]},e.id)),"Виллы без блоков"!==e.data.structure&&!e1("block").some(a=>a.data.project===e.id)&&(0,n.jsx)("p",{className:"muted-note",children:"Добавьте первый блок или объект этого проекта."})]}),scaleControl),(0,n.jsx)("div",{className:"project-add-footer",children:(0,n.jsxs)(F,{variant:"outline",className:"project-add-inside",onClick:()=>"Виллы без блоков"===e.data.structure?eH("unit",void 0,{project:e.id,block:"",type:"Вилла",price:"",positionX:Math.max(0,...e1("unit").filter(a=>a.data.project===e.id).map(e=>Number(e.data.positionX)))+1}):eH("block",void 0,{project:e.id}),children:[(0,n.jsx)(eu.A,{}),"Виллы без блоков"===e.data.structure?"Добавить виллу":"Добавить блок"]})})]})]},e.id)}):(0,n.jsx)("div",{className:"panel",children:ag("project","Добавьте первый девелоперский проект")})]}),["clients","deals","payments","receipts"].includes(A)&&(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)("div",{className:"toolbar",children:[(0,n.jsx)(aO,{value:es,change:ei}),"clients"!==A&&"transfers"!==A&&(0,n.jsx)("div",{className:"filter",children:(0,n.jsx)(aY,{value:el,onChange:ec,label:"Проект",items:e1("project").map(e=>({value:e.id,label:String(e.data.name)}))})}),(0,n.jsx)("div",{className:"filter",children:(0,n.jsx)(aY,{value:ef,onChange:ey,label:"Статус",items:[...new Set(e1(aE[A]).map(e=>e.data.status).filter(Boolean))].map(e=>({value:String(e),label:aI(e)}))})}),(el||ef||es)&&(0,n.jsx)(F,{variant:"ghost",onClick:()=>{ec(""),ey(""),ei("")},children:"Сбросить"})]}),"deals"===A&&(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)("div",{className:"toolbar",children:[(0,n.jsx)("div",{className:"filter",children:(0,n.jsx)(aY,{label:"Агентство продажи",value:o,onChange:e=>{u(e),h("")},items:e1("agency").map(e=>({value:e.id,label:String(e.data.name)}))})}),(0,n.jsx)("div",{className:"filter",children:(0,n.jsx)(aY,{label:"Агент продажи",value:m,onChange:h,items:e1("agent").filter(e=>!o||e.data.agency===o).map(e=>({value:e.id,label:String(e.data.name)}))})}),(o||m)&&(0,n.jsx)(F,{variant:"ghost",onClick:()=>{u(""),h("")},children:"Все агентства и агенты"})]}),(0,n.jsxs)("div",{className:"selection-total",children:[(0,n.jsxs)("span",{children:["Продаж по выборке: ",e1("deal").filter(as).filter(aS).length," \xb7 действующие и завершённые сделки"]}),(0,n.jsxs)("strong",{children:[g(aC(e1("deal").filter(as)))," USD"]})]})]}),"payments"===A&&(0,n.jsxs)("div",{className:"selection-total",children:[(0,n.jsxs)("span",{children:["Остаток по выборке \xb7 ",al.length," платежей"]}),(0,n.jsxs)(F,{variant:"outline",onClick:function(){let e=e=>{let a=String(e??"");return/^[=+@-]/.test(a)&&(a="'"+a),'"'+a.replaceAll('"','""')+'"'},a="\uFEFF"+[["Платёж","Сделка","Месяц","Статус","Сумма USD","Оплачено деньгами USD","Неденежное погашение USD","Остаток USD"],...al.map(e=>[e.data.name,eG(e.data.deal),N(z,e),e.data.status,budgetAmount(e),b(z,e.id),f(z,e.id),y(z,e)])].map(a=>a.map(e).join(";")).join("\r\n"),t=URL.createObjectURL(new Blob([a],{type:"text/csv;charset=utf-8"})),n=document.createElement("a");n.href=t,n.download="payments-v2.csv",n.click(),setTimeout(()=>URL.revokeObjectURL(t),1e3)},children:[(0,n.jsx)(eb.A,{}),"CSV"]}),(0,n.jsxs)("strong",{children:[g(ao(al))," USD"]})]}),(0,n.jsx)("div",{className:"panel",children:aA(e1(aE[A]).filter(e=>"clients"===A?(!es||Object.values(e.data).join(" ").toLowerCase().includes(es.toLowerCase()))&&(!ef||e.data.status===ef):as(e)),aE[A])})]}),"agencies"===A&&(0,n.jsx)(n.Fragment,{children:(0,n.jsxs)(ai,{value:d,onValueChange:e=>{c(e),ei(""),u("")},children:[(0,n.jsxs)(ar,{"aria-label":"Справочники агентств",children:[(0,n.jsx)(ad,{value:"agency",children:"Агентства"}),(0,n.jsx)(ad,{value:"agent",children:"Агенты"})]}),(0,n.jsxs)(ac,{value:d,children:[(0,n.jsxs)("div",{className:"toolbar",children:[(0,n.jsx)(aO,{value:es,change:ei}),"agent"===d&&(0,n.jsx)("div",{className:"filter",children:(0,n.jsx)(aY,{label:"Агентство",value:o,onChange:u,items:e1("agency").map(e=>({value:e.id,label:String(e.data.name)}))})})]}),(0,n.jsx)("p",{className:"muted-note",children:"Продажи: действующие и завершённые сделки. Сумма — стоимость договоров, не поступления. Незаданные агентства и агенты остаются в сделках без атрибуции."}),(0,n.jsx)("div",{className:"panel",children:e1(d).length?(0,n.jsxs)(e2,{children:[(0,n.jsx)(e5,{children:(0,n.jsxs)(e4,{children:[(0,n.jsx)(e6,{children:"Название / имя"}),(0,n.jsx)(e6,{children:"agency"===d?"Агентов":"Агентство"}),[["count","Продаж"],["amount","Договоры, USD"]].map(([e,a])=>(0,n.jsx)(e6,{"aria-sort":l?.key===e?"asc"===l.direction?"ascending":"descending":"none",children:(0,n.jsxs)("button",{className:"agency-sort-button",onClick:()=>{r(a=>({key:e,direction:a?.key===e&&"desc"===a.direction?"asc":"desc"}))},title:"Нажмите, чтобы изменить порядок",children:[a,(0,n.jsx)("span",{"aria-hidden":"true",children:l?.key===e?"desc"===l.direction?"↓":"↑":"↕"})]})},e)),(0,n.jsx)(e6,{})]})}),(0,n.jsx)(e3,{children:e1(d).filter(e=>(!es||[e.data.name,e.data.phone,e.data.email,eG(e.data.agency)].join(" ").toLowerCase().includes(es.toLowerCase()))&&("agent"!==d||!o||e.data.agency===o)).sort(function(e,a){return l?((aD.get(e.id)?.[l.key]||0)-(aD.get(a.id)?.[l.key]||0))*("asc"===l.direction?1:-1)||String(e.data.name).localeCompare(String(a.data.name),"ru"):0}).map(e=>{let a=e1("deal").filter(a=>a.data[e.kind]===e.id);return(0,n.jsxs)(e4,{children:[(0,n.jsxs)(e9,{children:[(0,n.jsx)("button",{className:"record-link",onClick:()=>eN(e),children:e.data.name}),(0,n.jsxs)("small",{children:[e.data.phone," ",e.data.email]})]}),(0,n.jsx)(e9,{children:"agency"===e.kind?e1("agent").filter(a=>a.data.agency===e.id).length:eG(e.data.agency)}),(0,n.jsx)(e9,{children:a.filter(aS).length}),(0,n.jsx)(e9,{children:g(aC(a))}),(0,n.jsxs)(e9,{children:[(0,n.jsx)(F,{variant:"ghost",onClick:()=>{eZ("deals"),"agency"===e.kind?u(e.id):(u(String(e.data.agency)),h(e.id))},children:"Сделки"}),(0,n.jsx)(F,{variant:"ghost","aria-label":"Редактировать "+e.data.name,onClick:()=>eH(e.kind,e),children:(0,n.jsx)(D.A,{size:16})})]})]},e.id)})})]}):ag(d,"Добавьте "+("agency"===d?"агентство":"агента"))})]})]})}),"transfers"===A&&n.jsx(ReinvestmentOverview,{rows:z,onOpenRecord:eN}),"clients-platform"===A&&n.jsx(ClientsPlatformDemo,{onNavigate:eZ}),"stage-tracker"===A&&n.jsx(StageTracker,{rows:z}),"stage-payments"===A&&n.jsx(PaymentPlan,{rows:z,canEdit:["owner","editor"].includes(paymentPlanRole),onCalendarCommentSaved:applyPaymentPlanComment,onSelect:eN,constructionForProject:project=>constructionGroups(z,project),getProjectStatus:project=>projectConstructionOverview(project,e1("block"))}),"stages"===A&&(0,n.jsxs)(n.Fragment,{children:[el&&n.jsx(F,{variant:"outline",className:"stage-project-back",onClick:()=>ec(""),children:"← Все строящиеся проекты"}),e1("block").length?e1("project").filter(e=>"Исторический"!==e.data.recordType&&(el?e.id===el:!aw(e))).map(e=>(0,n.jsxs)("section",{className:"panel "+(aw(e)?"construction-complete":""),children:[(0,n.jsxs)("div",{className:"panel-heading",children:[(0,n.jsx)("h2",{children:e.data.name}),aw(e)&&(0,n.jsxs)("span",{className:"badge green construction-badge",children:[(0,n.jsx)(eg.A,{size:16}),"Достроено"]})]}),ae(e.id).filter(e=>el||!aw(e)).map(e=>(0,n.jsxs)("details",{className:"block "+(aw(e)?"construction-complete":""),children:[(0,n.jsxs)("summary",{children:[(0,n.jsx)(ep.A,{size:18}),(0,n.jsx)("strong",{children:e.data.name}),(0,n.jsxs)("span",{children:[russianCount(e1("stage").filter(a=>a.data.block===e.id).length,"этап","этапа","этапов")]}),aw(e)&&(0,n.jsxs)("span",{className:"badge green construction-badge",children:[(0,n.jsx)(eg.A,{size:16}),"Достроено"]})]}),(0,n.jsxs)("div",{className:"block-body",children:[e1("stage").filter(a=>a.data.block===e.id).sort((e,a)=>Number(e.data.number)-Number(a.data.number)).map(e=>(0,n.jsxs)("button",{className:"stage-row",onClick:()=>eN(e),children:[(0,n.jsx)("span",{className:"stage-number",children:e.data.number}),(0,n.jsx)("strong",{children:e.data.name}),(0,n.jsxs)("span",{children:[stagePlannedLabel(e)," \xb7 ",e.data.status||"Не начат",e.data.completedDate?" \xb7 "+e.data.completedDate:""]}),(0,n.jsx)(D.A,{size:16})]},e.id)),!aw(e)&&(0,n.jsxs)(F,{variant:"outline",onClick:()=>eH("stage",void 0,{block:e.id,number:Math.max(0,...e1("stage").filter(a=>a.data.block===e.id).map(e=>Number(e.data.number)))+1}),children:[(0,n.jsx)(eu.A,{}),"Добавить этап"]}),aw(e)&&(0,n.jsx)("p",{className:"muted-note",children:"Объект достроен. Этапы сохранены для истории."})]})]},e.id))]},e.id)):(0,n.jsx)("div",{className:"panel",children:(0,n.jsxs)(e7,{children:[(0,n.jsx)(at,{children:"Сначала добавьте проект и блок"}),(0,n.jsx)(an,{children:"У каждого блока будет свой пронумерованный график."}),(0,n.jsx)(F,{onClick:()=>eZ("projects"),children:"Проекты и юниты"})]})})]}),"discrepancies"===A&&n.jsx(WorkspaceDiscrepancies,{
 records:e1("discrepancy"),projects:e1("project"),lookup:eW,
 describe:e0,projectFor:eQ,open:eN,edit:record=>eH("discrepancy",record)
}),"audit"===A&&(0,n.jsxs)("div",{className:"panel",children:[(0,n.jsx)("div",{className:"panel-heading",children:(0,n.jsx)("h2",{children:"Последние 300 операций"})}),$.length?$.map(e=>(0,n.jsxs)("details",{className:"audit-row",children:[(0,n.jsxs)("summary",{children:[(0,n.jsx)(ed.A,{size:17}),(0,n.jsxs)("span",{children:[(0,n.jsxs)("strong",{children:[e.action," \xb7 ",x[e.kind]]}),(0,n.jsxs)("small",{children:[String(JSON.parse(e.after_json).name)," \xb7 ",e.actor]})]}),(0,n.jsx)("time",{children:new Date(e.at).toLocaleString("ru-RU")})]}),(0,n.jsx)("div",{className:"audit-changes",children:(af[e.kind]||[]).concat(e.kind==="project"?projectManualReviewAuditFields:[]).filter(a=>JSON.parse(e.before_json||"{}")[a.key]!==JSON.parse(e.after_json)[a.key]).map(a=>(0,n.jsxs)("p",{children:[(0,n.jsxs)("strong",{children:[a.label,":"]})," ",a.ref?eG(JSON.parse(e.before_json||"{}")[a.key]):String(JSON.parse(e.before_json||"{}")[a.key]??"—")," → ",a.ref?eG(JSON.parse(e.after_json)[a.key]):String(JSON.parse(e.after_json)[a.key]??"—")]},a.key))})]},e.id)):(0,n.jsxs)(e7,{children:[(0,n.jsx)(at,{children:"Изменений пока нет"}),(0,n.jsx)(an,{children:"Создание и редактирование записей появятся здесь автоматически."})]})]}),"team"===A&&(0,n.jsxs)("div",{className:"panel",children:[(0,n.jsx)("div",{className:"panel-heading",children:(0,n.jsxs)("div",{children:[(0,n.jsx)("h2",{children:"Доступ к рабочему пространству"}),(0,n.jsx)("p",{children:"Доступ выдаётся участникам команды по учётной записи."})]})}),(0,n.jsx)("div",{className:"role-grid",children:[["Владелец","Полный доступ к данным; назначение участников через администратора базы"],["Редактор","Просмотр, создание и изменение записей"],["Просмотр","Чтение данных без права изменений"]].map(([e,a])=>(0,n.jsxs)("div",{children:[(0,n.jsx)("h3",{children:e}),(0,n.jsx)("p",{children:a})]},e))}),(0,n.jsx)("p",{className:"muted-note",children:"Для приглашения сотрудника обратитесь к администратору. Все изменения сохраняются в журнале."})]})]})]})]}),e&&eW(e)&&(0,n.jsx)(W,{project:eW(e),onClose:()=>a(""),onSaved:eX},e),t&&eW(t)&&(0,n.jsx)(aF,{unit:eW(t),rows:z,initialClientDeal:searchClientDeal,onClose:()=>{setSearchClientDeal("");i("")},onBack:()=>{let unit=eW(t);setSearchClientDeal("");i("");eN(unit)},onSaved:eX,onEditCompany:projectId=>{setSearchClientDeal("");i("");a(projectId)}},t+"-"+searchClientDeal),(0,n.jsx)(P,{open:!!eA,onOpenChange:e=>{e||e$||eU(null)},children:(0,n.jsxs)(K,{className:"editor",children:[(0,n.jsxs)(I,{children:[(0,n.jsxs)(Y,{children:[eA?.row?"Редактировать":"Добавить",": ",eA?x[eA.kind].toLowerCase():""]}),(0,n.jsx)(B,{children:eA?.kind==="unit"?"Ряд и колонка задают расположение на шахматке.":eA?.kind==="payment"?"Платёж по этапу активируется после фактического завершения этапа; плановый месяц не создаёт обязанность платить.":"Изменения сохраняются в базе и журнале операций."})]}),(0,n.jsxs)("form",{onSubmit:aj,children:[(0,n.jsx)("div",{className:"form-grid",children:eA&&af[eA.kind].filter(e=>!("deal"===eA.kind&&"agent"===e.key&&s(z,ez.agency))).map(e=>"discrepancy"===eA.kind&&"entityId"===e.key?{...e,ref:ez.entityKind}:e).filter(e=>!["penaltyFor","penaltyBasis"].includes(e.key)||"Штраф"===ez.purpose).filter(e=>"unit"!==eA.kind||"block"!==e.key||eW(ez.project)?.data.structure!=="Виллы без блоков").filter(e=>"payment"!==eA.kind||(e.key==='noticeReceivedDate'||e.key==='noticeReceiptReference'?ez.noticePeriodDays===30:ez.noticePeriodDays===30? !['month','offset','dueDate','rule'].includes(e.key):ez.rule==='Этап'?e.key!=='month':!['stage','offset'].includes(e.key))).filter(e=>"leaseholdYears"!==e.key||"Лизхолд"===ez.tenureType).map(e=>(0,n.jsxs)("label",{className:"textarea"===e.type?"wide":"",children:[(0,n.jsxs)("span",{children:[e.label,e.required?" *":""]}),e.ref?(0,n.jsx)(aY,{label:e.label,value:String(ez[e.key]||""),onChange:a=>eT({...ez,[e.key]:a,..."deal"===e.key?{stage:""}:"project"===e.key?{block:""}:"agency"===e.key?{agent:""}:{}}),items:e1(e.ref).filter(a=>"penaltyFor"!==e.key||a.data.deal===ez.deal&&"Штраф"!==a.data.purpose&&a.id!==eA.row?.id).filter(a=>"stage"!==eA.kind||"block"!==e.key||!aw(a)||a.id===ez.block).filter(a=>"historicalUnit"!==eA.kind||"project"!==e.key||"Исторический"===a.data.recordType).filter(a=>"agent"!==e.key||!!ez.agency&&a.data.agency===ez.agency).filter(a=>"block"!==e.key||!ez.project||a.data.project===ez.project).filter(a=>"stage"!==e.key||!!eW(eW(ez.deal)?.data.unit)&&k(z,a,eW(eW(ez.deal)?.data.unit))).map(e=>({value:e.id,label:e0(e)}))}):e.options?(0,n.jsx)(aY,{label:e.label,value:String(ez[e.key]||""),onChange:a=>eT({...ez,[e.key]:a,..."entityKind"===e.key?{entityId:""}:{}}),items:e.options.filter(Boolean).map(a=>({value:a,label:"entityKind"===e.key?x[a]:aI(a)}))}):"textarea"===e.type?(0,n.jsx)(O,{value:ez[e.key]||"",onChange:a=>eT({...ez,[e.key]:a.target.value})}):(0,n.jsx)(q,{"aria-label":e.label,required:e.required,type:e.type||"text",min:"month"===e.type?"payment"===eA.kind?"2000-01":"2024-01":"number"===e.type?0:void 0,step:"number"===e.type?"any":void 0,value:ez[e.key]??"",onChange:a=>eT({...ez,[e.key]:a.target.value})}),(0,n.jsx)(X,{value:ez[e.key]})]},e.key))}),eM&&(0,n.jsx)("p",{className:"form-error",role:"alert",children:eM}),(0,n.jsxs)("div",{className:"form-footer",children:[(0,n.jsx)(F,{type:"button",variant:"outline",disabled:e$,onClick:()=>eU(null),children:"Отмена"}),(0,n.jsxs)(F,{disabled:e$,children:[e$?(0,n.jsx)(ej.A,{className:"animate-spin"}):(0,n.jsx)(eg.A,{}),e$?"Сохраняем…":"Сохранить"]})]})]})]})}),(0,n.jsx)(ek,{open:!!ev,onOpenChange:e=>{e||eN(null)},children:(0,n.jsxs)(ew,{className:"detail",children:[ev&&["client","deal","payment","receipt"].includes(ev.kind)&&recordUnit(z,ev)&&(0,n.jsx)(UnitBackButton,{onClick:()=>eN(recordUnit(z,ev))}),(0,n.jsxs)(eS,{children:[(0,n.jsx)(eD,{children:ev?x[ev.kind]:""}),(0,n.jsx)(eC,{children:ev?.data.name})]}),ev&&("unit"===ev.kind?(0,n.jsx)(aU,{unit:ev,rows:z,onSelect:eN,stageTrigger:ConstructionStageTrigger,onRefresh:refreshBudgetRows,onReviewSaved:applyManualReviewRecord,onEdit:()=>eH("unit",ev),onDiscrepancy:()=>eH("discrepancy",void 0,{entityKind:"unit",entityId:ev.id,name:`Проверить: ${ev.data.name}`})},ev.id):(0,n.jsxs)("div",{className:"detail-body",children:[ev.kind!=="sourceOverdue"&&(0,n.jsxs)(F,{variant:"outline",onClick:()=>eH(ev.kind,ev),children:[(0,n.jsx)(D.A,{}),"Редактировать"]}),!["discrepancy","historicalUnit"].includes(ev.kind)&&(0,n.jsxs)("div",{className:"linked-discrepancies",children:[(0,n.jsxs)(F,{variant:"outline",onClick:()=>eH("discrepancy",void 0,{entityKind:ev.kind,entityId:ev.id,name:`Проверить: ${ev.data.name}`}),children:[(0,n.jsx)(er.A,{size:16}),"Отметить расхождение"]}),e1("discrepancy").filter(e=>e.data.entityId===ev.id).map(e=>(0,n.jsxs)("button",{className:"related",onClick:()=>eN(e),children:[e.data.name,(0,n.jsx)("span",{children:e.data.status})]},e.id))]}),(0,n.jsx)("dl",{children:af[ev.kind].filter(e=>!(ev.kind==="client"&&["sourceReferences","notes"].includes(e.key))).filter(e=>!("deal"===ev.kind&&"agent"===e.key&&s(z,ev.data.agency))).filter(e=>"name"!==e.key&&!("unit"===ev.kind&&"block"===e.key&&!ev.data.block)).map(e=>(0,n.jsxs)("div",{children:[(0,n.jsx)("dt",{children:e.label}),(0,n.jsx)("dd",{children:e.ref?(0,n.jsx)("button",{className:"record-link",onClick:()=>eN(eW(ev.data[e.key])||null),children:eG(ev.data[e.key])}):"month"===e.type?w(String(ev.data[e.key]||"")):"entityKind"===e.key?x[ev.data[e.key]]:"status"===e.key?aI(ev.kind==="payment"?paymentDisplayStatus(z,ev):ev.data[e.key]):(0,n.jsx)(V,{value:ev.data[e.key]||"—"})})]},e.key))}),"payment"===ev.kind&&(0,n.jsxs)("div",{className:"notice",children:["Денежные оплаты: ",g(b(z,ev.id))," USD",(0,n.jsx)("br",{}),"Неденежное погашение: ",g(f(z,ev.id))," USD",(0,n.jsx)("br",{}),"Остаток: ",g(y(z,ev))," USD",(0,n.jsx)("br",{}),"Прогноз: ",w(N(z,ev)),(0,n.jsx)(F,{onClick:()=>eH("receipt",void 0,{payment:ev.id,amount:y(z,ev)}),children:"Добавить поступление"})]}),"deal"===ev.kind&&(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)("div",{className:"notice",children:["Денежные оплаты: ",g(e1("payment").filter(e=>e.data.deal===ev.id).reduce((e,a)=>e+b(z,a.id),0))," USD",(0,n.jsx)("br",{}),"Зачёты и прощение: ",g(e1("payment").filter(e=>e.data.deal===ev.id).reduce((e,a)=>e+f(z,a.id),0))," USD",(0,n.jsx)("br",{}),"Превышение денежных оплат над ценой договора: ",g(Math.max(0,e1("payment").filter(e=>e.data.deal===ev.id).reduce((e,a)=>e+b(z,a.id),0)-Number(ev.data.price)))," USD"]}),(0,n.jsx)("h3",{children:"График платежей"}),e1("payment").filter(e=>e.data.deal===ev.id).map(e=>(0,n.jsxs)("button",{className:"related",onClick:()=>eN(e),children:[e.data.name,(0,n.jsxs)("span",{children:[g(y(z,e))," USD"]})]},e.id)),(0,n.jsxs)(F,{onClick:()=>eH("payment",void 0,{deal:ev.id}),children:[(0,n.jsx)(eu.A,{}),"Добавить платёж"]}),(0,n.jsxs)("p",{className:"muted-note",children:["График: ",g(e1("payment").filter(e=>e.data.deal===ev.id).reduce((e,a)=>e+budgetAmount(a),0))," из ",g(Number(ev.data.price))," USD цены сделки."]})]}),["client","unit"].includes(ev.kind)&&(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("h3",{children:"Связанные сделки"}),e1("deal").filter(e=>e.data[ev.kind]===ev.id).map(e=>(0,n.jsxs)("button",{className:"related",onClick:()=>eN(e),children:[(0,n.jsxs)("span",{children:[e.data.name,(0,n.jsxs)("small",{children:[e.data.status," \xb7 ",g(Number(e.data.price))," USD"]})]}),(0,n.jsx)(ep.A,{size:16})]},e.id)),(0,n.jsxs)(F,{variant:"outline",onClick:()=>eH("deal",void 0,{[ev.kind]:ev.id}),children:[(0,n.jsx)(eu.A,{}),"Добавить сделку"]})]})]}))]})}),(0,n.jsx)(ax,{position:"bottom-right"})]})}function aq({label:e,value:a,note:t,danger:s=!1}){return(0,n.jsxs)("div",{className:"metric "+(s?"danger":""),children:[(0,n.jsx)("p",{children:e}),(0,n.jsx)("strong",{children:a}),(0,n.jsx)("small",{children:t})]})}function aO({value:e,change:a}){return(0,n.jsxs)("div",{className:"search",children:[(0,n.jsx)(ef.A,{size:18}),(0,n.jsx)(q,{value:e,onChange:e=>a(e.target.value),placeholder:"Поиск по названию, клиенту, юниту…","aria-label":"Поиск"})]})}function aJ({out:e,months:a,payments:t,rows:s}){let i=t.filter(a=>j.includes(String(a.data.status))===e),l=[...new Set(i.map(e=>String(e.data.status)))],r=e=>e.reduce((e,a)=>e+Math.round(100*y(s,a)),0)/100;return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(e4,{className:e?"forecast-group excluded":"forecast-group",children:(0,n.jsx)(e9,{colSpan:a.length+2,children:e?"Не учитываем в прогнозе":"Ожидаемые поступления"})}),l.map(t=>(0,n.jsxs)(e4,{className:e?"excluded":"",children:[(0,n.jsx)(e9,{children:t}),a.map(e=>(0,n.jsx)(e9,{children:g(r(i.filter(a=>a.data.status===t&&N(s,a)===e)))},e)),(0,n.jsx)(e9,{children:g(r(i.filter(e=>e.data.status===t)))})]},t)),(0,n.jsxs)(e4,{className:e?"total-row excluded":"total-row",children:[(0,n.jsxs)(e9,{children:["Итого ",e?"не учитываем":"ожидаем"]}),a.map(e=>(0,n.jsx)(e9,{children:g(r(i.filter(a=>N(s,a)===e)))},e)),(0,n.jsx)(e9,{children:g(r(i))})]})]})}},4223:()=>{},5059:(e,a,t)=>{"use strict";let n;t.d(a,{St:()=>l,X4:()=>r,wx:()=>i});var s=t(8935);function i(){let e="https://zmqdlswimqvpfpfkruog.supabase.co",a="sb_publishable_7fbhcHFvEBPZLFSJUZlHaQ_0fd6Hkl8";if(!e||!a)throw Error("Подключение к базе ещё не настроено.");return n??=(0,s.UU)(e,a)}let workspaceHealthy=false,workspaceReadPromise=null;
async function l(path,options={}){
 const method=String(options.method||"GET").toUpperCase();
 if(method!=="GET"){
  if(!workspaceHealthy)return new Response(JSON.stringify({error:"Сначала обновите рабочую базу. Сохранение недоступно, пока нет подключения."}),{status:503,headers:{"Content-Type":"application/json"}});
  return portfolioRequestOnce(path,options);
 }
 if(path!=="/api/workspace")return portfolioRequestOnce(path,options);
 if(!workspaceReadPromise)workspaceReadPromise=(async()=>{
  for(let attempt=0;attempt<3;attempt++){
   const controller=new AbortController(),timeoutError=new Error("Рабочая база не ответила за 45 секунд. Попробуйте повторить загрузку."),timer=setTimeout(()=>controller.abort(timeoutError),45000);
   try{
    let response=await portfolioRequestOnce(path,{...options,signal:controller.signal});
    if(response.status===546){
     response=await portfolioRequestOnce(path,{...options,signal:controller.signal},true);
    }
    if([429,502,503,504,546].includes(response.status)&&attempt<2){await new Promise(resolve=>setTimeout(resolve,(attempt+1)*1500));continue}
    workspaceHealthy=false;
    if(response.ok){try{const payload=await response.clone().json();workspaceHealthy=Array.isArray(payload.rows)&&!!payload.user}catch(error){if(controller.signal.aborted)throw controller.signal.reason||timeoutError}}
    return response;
   }catch(error){workspaceHealthy=false;if(controller.signal.aborted)throw controller.signal.reason||timeoutError;if(attempt===2)throw error;await new Promise(resolve=>setTimeout(resolve,(attempt+1)*1500))}
   finally{clearTimeout(timer)}
  }
 })().finally(()=>{workspaceReadPromise=null});
 return (await workspaceReadPromise).clone();
}
async function portfolioRequestOnce(path,options={},directRead=false){
 const {data:{session}}=await i().auth.getSession();
 if(!session)return new Response(JSON.stringify({error:"Войдите в систему.",signin:true}),{status:401});
 const headers=new Headers(options.headers);
 headers.set("Authorization","Bearer "+session.access_token);
 headers.set("apikey","sb_publishable_7fbhcHFvEBPZLFSJUZlHaQ_0fd6Hkl8");
 const base="https://zmqdlswimqvpfpfkruog.supabase.co";
 if(directRead){
  headers.set("Content-Type","application/json");
  return fetch(base+"/rest/v1/rpc/portfolio_workspace_read",{method:"POST",body:"{}",headers,signal:options.signal,cache:"no-store"});
 }
 return fetch(base+"/functions/v1/portfolio-api",{...options,headers,cache:"no-store"});
}let r=e=>`/portfolio-app${e}`},6734:(e,a,t)=>{Promise.resolve().then(t.bind(t,1977))},7034:()=>{},8893:()=>{},9385:()=>{}},e=>{e.O(0,[697,339,716,844,347,158,358],()=>e(e.s=6734)),_N_E=e.O()}]);

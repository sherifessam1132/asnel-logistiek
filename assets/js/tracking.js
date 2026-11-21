/**
 * ASNEL Logistiek - Track & Trace Module
 */

const MockTrackingData = {
  "ASN-8921": {
    code: "ASN-8921",
    statusKey: "in_transit",
    statusNL: "Onderweg naar Bestemming (A2 Noord)",
    statusEN: "In Transit to Destination (A2 Northbound)",
    statusAR: "في الطريق إلى وجهة التسليم (طريق A2 شمالاً)",
    etaNL: "Vandaag rond 14:15 uur",
    etaEN: "Today around 14:15 CET",
    etaAR: "اليوم حوالي الساعة 14:15",
    origin: "Utrecht (Bedrijventerrein Lage Weide)",
    originAR: "أوترخت (منطقة لاخي فايدي الصناعية)",
    destination: "Amsterdam Zuidas",
    destinationAR: "أمستردام زويداس",
    driver: "Koen de J. (Bestelbus #14)",
    driverAR: "كون د. ي. (شاحنة #14)",
    currentStep: 3, // 1 to 5
    events: [
      { step: 1, time: "11:30", labelNL: "Zending digitaal aangemeld door verzender", labelEN: "Shipment registered digitally by sender", labelAR: "تم تسجيل الشحنة رقمياً من قبل المرسل" },
      { step: 2, time: "12:15", labelNL: "Opgehaald door ASNEL koerier in Utrecht", labelEN: "Collected by ASNEL courier in Utrecht", labelAR: "تم استلام الشحنة بواسطة سائق أسنيل في أوترخت" },
      { step: 3, time: "12:45", labelNL: "In transitie op A2 richting Amsterdam", labelEN: "In transit on A2 motorway towards Amsterdam", labelAR: "في الطريق عبر الطريق السريع A2 باتجاه أمستردام" },
      { step: 4, time: "Verwacht 14:00", timeAR: "متوقع 14:00", labelNL: "Aankomst bij bestemmingsadres", labelEN: "Arrival at delivery address", labelAR: "الوصول إلى عنوان التسليم" },
      { step: 5, time: "Verwacht 14:15", timeAR: "متوقع 14:15", labelNL: "Digitale handtekening & POD", labelEN: "Digital signature & proof of delivery", labelAR: "التوقيع الرقمي وإثبات الاستلام النهائي" }
    ]
  },
  "ASN-4310": {
    code: "ASN-4310",
    statusKey: "picked_up",
    statusNL: "Opgehaald in Utrecht - Gereed voor Vertrek",
    statusEN: "Collected in Utrecht - Ready for Departure",
    statusAR: "تم الاستلام في أوترخت - جاهز للانطلاق",
    etaNL: "Vandaag voor 16:30 uur",
    etaEN: "Today before 16:30 CET",
    etaAR: "اليوم قبل الساعة 16:30",
    origin: "Utrecht Centrum",
    originAR: "وسط أوترخت",
    destination: "Rotterdam Maasvlakte",
    destinationAR: "روتردام ماسفلاكتي",
    driver: "Tariq M. (Vito Express #08)",
    driverAR: "طارق م. (فيتو إكسبريس #08)",
    currentStep: 2,
    events: [
      { step: 1, time: "13:00", labelNL: "Zending aangemeld via spoedportaal", labelEN: "Shipment created via express portal", labelAR: "تم تسجيل الشحنة عبر بوابة الطلبات المستعجلة" },
      { step: 2, time: "13:38", labelNL: "Pakket gescand en geladen in Utrecht", labelEN: "Package scanned and loaded in Utrecht", labelAR: "تم فحص الشحنة وتحميلها في أوترخت" },
      { step: 3, time: "Gepland 14:15", timeAR: "مجدول 14:15", labelNL: "Onderweg via snelweg A12/A20", labelEN: "In transit via A12/A20 corridor", labelAR: "في الطريق عبر مسار A12 / A20" },
      { step: 4, time: "Gepland 15:45", timeAR: "مجدول 15:45", labelNL: "Aankomst Rotterdam Havens", labelEN: "Arrival Rotterdam Port area", labelAR: "الوصول إلى منطقة موانئ روتردام" },
      { step: 5, time: "Gepland 16:15", timeAR: "مجدول 16:15", labelNL: "Overhandiging met legitimatiecheck", labelEN: "Handover with ID verification", labelAR: "التسليم باليد مع فحص إثبات الشخصية" }
    ]
  },
  "ASN-9012": {
    code: "ASN-9012",
    statusKey: "delivered",
    statusNL: "Succesvol Afgeleverd met Handtekening",
    statusEN: "Delivered Successfully with Signature",
    statusAR: "تم التسليم بنجاح مع التوقيع",
    etaNL: "Afgeleverd om 10:42 uur",
    etaEN: "Delivered at 10:42 CET",
    etaAR: "تم التسليم عند الساعة 10:42",
    origin: "Nieuwegein",
    originAR: "نيوفيخين",
    destination: "Den Haag Bezuidenhout",
    destinationAR: "لاهاي بيزويدنهوت",
    driver: "Dennis V. (Bakwagen #02)",
    driverAR: "دينيس ف. (شاحنة كبيرة #02)",
    recipient: "J. van Dam (Handtekening geverifieerd)",
    recipientAR: "ج. فان دام (تم التحقق من التوقيع)",
    currentStep: 5,
    events: [
      { step: 1, time: "08:15", labelNL: "Zending aangemeld", labelEN: "Consignment registered", labelAR: "تم تسجيل الشحنة" },
      { step: 2, time: "08:45", labelNL: "Opgehaald in Nieuwegein", labelEN: "Collected in Nieuwegein", labelAR: "تم الاستلام في نيوفيخين" },
      { step: 3, time: "09:20", labelNL: "In transit via A12 Gouda - Den Haag", labelEN: "In transit via A12 Gouda - The Hague", labelAR: "في الطريق عبر A12 جودا - لاهاي" },
      { step: 4, time: "10:15", labelNL: "Koerier ter plaatse bij ontvanger", labelEN: "Courier arrived at recipient address", labelAR: "وصل السائق إلى عنوان المستلم" },
      { step: 5, time: "10:42", labelNL: "Ontvangen door J. van Dam (POD beschikbaar)", labelEN: "Signed and received by J. van Dam (POD available)", labelAR: "استلمها ج. فان دام (إثبات التسليم متاح)" }
    ]
  }
};

function getTrackingInfo(rawCode) {
  const code = (rawCode || "").trim().toUpperCase();
  if (MockTrackingData[code]) {
    return MockTrackingData[code];
  }

  // Generate dynamic realistic tracking for any custom code entered
  const isCustomCode = code.length > 2;
  const cleanCode = isCustomCode ? code : "ASN-" + Math.floor(1000 + Math.random() * 9000);
  
  return {
    code: cleanCode,
    statusKey: "in_transit",
    statusNL: "In behandeling & Gepland voor Vandaag",
    statusEN: "Active & Scheduled for Delivery Today",
    statusAR: "قيد المعالجة ومجدول للتوصيل اليوم",
    etaNL: "Binnen 120 minuten",
    etaEN: "Within 120 minutes",
    etaAR: "خلال 120 دقيقة",
    origin: "Utrecht Hub",
    originAR: "مركز توزيع أوترخت",
    destination: "Regio Randstad",
    destinationAR: "منطقة الراندستاد",
    driver: "ASNEL Dispatcher Assigned",
    driverAR: "تم تعيين سائق من أسنيل",
    currentStep: 3,
    events: [
      { step: 1, time: "09:00", labelNL: "Opdracht geregistreerd in ASNEL dispatch systeem", labelEN: "Order registered in ASNEL dispatch system", labelAR: "تم تسجيل الطلب في نظام إدارة عمليات أسنيل" },
      { step: 2, time: "09:40", labelNL: "Opgehaald door dienstdoende chauffeur in Utrecht", labelEN: "Picked up by on-duty courier in Utrecht", labelAR: "تم الاستلام بواسطة السائق المناوب في أوترخت" },
      { step: 3, time: "10:15", labelNL: "Onderweg via centraal knooppunt Utrecht", labelEN: "In transit via Utrecht central motorway junction", labelAR: "في الطريق عبر التقاطع المركزي في أوترخت" },
      { step: 4, time: "Verwacht", timeAR: "متوقع", labelNL: "Aankomst bij afleveradres", labelEN: "Arrival at delivery destination", labelAR: "الوصول إلى عنوان التسليم" },
      { step: 5, time: "Verwacht", timeAR: "متوقع", labelNL: "Oplevering met digitale aftekening", labelEN: "Final handover with digital POD", labelAR: "التسليم النهائي مع التوقيع الرقمي" }
    ]
  };
}

window.CourierTracking = {
  getTrackingInfo,
  MockTrackingData
};

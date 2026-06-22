
const SHEET_ID='1OXY88LW4fSLpJt3TqlHOH-djyQiUAzOnQ7umUtPn73E';
const SHEET_MAP={
 announcements:0,
 events:1660867060,
 circulars:157095093,
 links:206301956
};

function getSheetData(sheetId){
 try{
  const ss=SpreadsheetApp.openById(SHEET_ID);
  const sheet=ss.getSheets().find(s=>s.getSheetId()===sheetId);
  if(!sheet)return[];
  const range=sheet.getDataRange();
  const values=range.getValues();
  if(values.length<2)return[];
  const headers=values[0];
  return values.slice(1).map(row=>
   headers.reduce((obj,header,i)=>{obj[header]=row[i]||'';return obj},{})
  );
 }catch(e){
  Logger.log('Error: '+e);
  return[];
 }
}

function doGet(e){
 const type=e.parameter.type||'';
 const side=e.parameter.side||'';
 const sheetId=SHEET_MAP[type];
 
 if(!sheetId && type!=='links')
  return ContentService.createTextOutput(JSON.stringify({error:'Invalid type'})).setMimeType(ContentService.MimeType.JSON);
 
 let data=getSheetData(sheetId);
 
 if(type==='links' && side){
  data=data.filter(row=>row.side===side);
 }
 
 return ContentService
 .createTextOutput(JSON.stringify(data))
 .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e){
 try {
  const data = JSON.parse(e.postData.contents);
  const ss = SpreadsheetApp.openById(SHEET_ID);
  
  const type = data.type;
  const action = data.action;
  const payload = data.data;
  
  let sheetId = SHEET_MAP[type];
  if (!sheetId) return sendError("Invalid type");
  
  const sheet = ss.getSheets().find(s => s.getSheetId() === sheetId);
  if (!sheet) return sendError("Sheet not found");
  
  if (action === "add") {
    // Add new row
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    const row = headers.map(header => payload[header] || "");
    sheet.appendRow(row);
    return sendSuccess("Item added");
  }
  
  if (action === "update") {
    // Update existing row
    const index = payload.index + 2; // +2 because index 0 is headers, arrays are 0-based
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    headers.forEach((header, col) => {
      if (payload[header] !== undefined) {
        sheet.getRange(index, col + 1).setValue(payload[header]);
      }
    });
    return sendSuccess("Item updated");
  }
  
  if (action === "delete") {
    // Delete row
    const index = payload.index + 2; // +2 because index 0 is headers, arrays are 0-based
    sheet.deleteRow(index);
    return sendSuccess("Item deleted");
  }
  
  return sendError("Unknown action");
 } catch(err) {
  Logger.log("Error: " + err);
  return sendError(err.toString());
 }
}

function sendSuccess(message) {
 return ContentService
  .createTextOutput(JSON.stringify({success: true, message: message}))
  .setMimeType(ContentService.MimeType.JSON);
}

function sendError(message) {
 return ContentService
  .createTextOutput(JSON.stringify({success: false, error: message}))
  .setMimeType(ContentService.MimeType.JSON);
}

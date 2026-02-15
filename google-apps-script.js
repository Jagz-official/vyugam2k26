/**
 * Google Apps Script for VYUGAM 2026 Event Registration
 * 
 * SETUP INSTRUCTIONS:
 * 1. Create a new Google Sheet.
 * 2. Rename the first sheet (tab) to "Registrations".
 * 3. Add the following headers in Row 1 (exact order matters):
 *    A1: Timestamp
 *    B1: Event Name
 *    C1: Team Name (Optional)
 *    
 *    // Leader (Member 1)
 *    D1: Leader Name
 *    E1: Leader Email
 *    F1: Leader Phone
 *    G1: Leader College
 *    H1: Leader Dept
 *    I1: Leader Year
 *    
 *    // Member 2
 *    J1: Member 2 Name
 *    K1: Member 2 Email
 *    L1: Member 2 Phone
 *    M1: Member 2 College
 *    N1: Member 2 Dept
 *    O1: Member 2 Year
 *    
 *    // Member 3
 *    P1: Member 3 Name
 *    Q1: Member 3 Email
 *    R1: Member 3 Phone
 *    S1: Member 3 College
 *    T1: Member 3 Dept
 *    U1: Member 3 Year
 *    
 *    // Member 4
 *    V1: Member 4 Name
 *    W1: Member 4 Email
 *    X1: Member 4 Phone
 *    Y1: Member 4 College
 *    Z1: Member 4 Dept
 *    AA1: Member 4 Year
 * 
 * 4. Go to Extensions > Apps Script.
 * 5. Paste this code into Code.gs.
 * 6. Save > Deploy > New deployment > Web app > Execute as Me > Access: Anyone > Deploy.
 * 7. Copy the Web App URL.
 */

function doPost(e) {
    const lock = LockService.getScriptLock();
    lock.tryLock(10000);

    try {
        const doc = SpreadsheetApp.getActiveSpreadsheet();
        const sheet = doc.getSheetByName("Registrations");

        const data = JSON.parse(e.postData.contents);

        // Prepare the row data
        // We will construct an array matching the header order above

        const row = [];

        // 1. Metadata
        row.push(new Date()); // Timestamp
        row.push(data.eventName || "");
        row.push(data.teamName || ""); // Optional

        // 2. Leader (Member 1)
        row.push(data.fullName || "");
        row.push(data.email || "");
        row.push("'" + (data.phone || ""));
        row.push(data.college || "");
        row.push(data.department || "");
        row.push(data.year || "");

        // 3. Additional Members (Members 2, 3, 4)
        // data.teamMembers should be an array of objects: [{fullName, email, ...}, ...]
        const maxMembers = 3; // Max 3 additional members for total team size 4

        for (let i = 0; i < maxMembers; i++) {
            const member = (data.teamMembers && data.teamMembers[i]) ? data.teamMembers[i] : {};
            row.push(member.fullName || "");
            row.push(member.email || "");
            row.push(member.phone ? "'" + member.phone : "");
            row.push(member.college || "");
            row.push(member.department || "");
            row.push(member.year || "");
        }

        sheet.appendRow(row);

        return ContentService.createTextOutput(JSON.stringify({ "result": "success", "row": sheet.getLastRow() }))
            .setMimeType(ContentService.MimeType.JSON);

    } catch (e) {
        return ContentService.createTextOutput(JSON.stringify({ "result": "error", "error": e.toString() }))
            .setMimeType(ContentService.MimeType.JSON);
    } finally {
        lock.releaseLock();
    }
}

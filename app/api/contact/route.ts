export async function POST(request: Request) {
  try {
    const formData = await request.json()

    // Google Sheets Web App URL
    const googleSheetsUrl = "https://script.google.com/macros/s/AKfycbyQKj7WiI85UdRh_y3gSZAik3Zw5hTaSQ40EnTONQBmmGq2bB9eW78zm60fokuM9EcP/exec"

    // Prepare data to send to Google Sheets
    const dataToSend = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone || "",
      message: formData.message,
      timestamp: new Date().toISOString(),
      sheetName: "Dmsheet"
    }

    // Send data to Google Sheets
    const response = await fetch(googleSheetsUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dataToSend),
      redirect: "follow"
    })

    if (!response.ok) {
      throw new Error(`Google Sheets API error: ${response.status}`)
    }

    const result = await response.json()

    return Response.json({
      success: true,
      message: "Form submitted successfully to Google Sheets",
      result
    })
  } catch (error) {
    console.error("Contact form error:", error)
    return Response.json({ 
      success: false, 
      error: "Failed to submit form to Google Sheets" 
    }, { status: 500 })
  }
}

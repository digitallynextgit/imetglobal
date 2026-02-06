import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
  try {
    // Parse the incoming request body as JSON
    const data = await request.json();

    // Extract required fields from the parsed data
    const {
      name,
      email,
      phone,
      role,
      city,
      state,
      country,
      yearsOfExperience,
      linkedInProfile,
      organization,
    } = data;

    // Log the parsed data for debugging (you can remove this in production)
    console.log(data);

    // Validate if all required fields are present
    const missingFields = [
      { field: "name", value: name },
      { field: "emailAddress", value: email },
      // { field: "message", value: message },
      { field: "phone", value: phone },
      { field: "role", value: role },
      { field: "city", value: city },
      { field: "state", value: state },
      { field: "country", value: country },
      { field: "organization", value: organization },
    ]
      .filter(({ value }) => !value)
      .map(({ field }) => field);

    if (missingFields.length > 0) {
      return NextResponse.json(
        {
          message: `Missing required fields: ${missingFields.join(", ")}. Please fill all mandatory fields.`,
        },
        { status: 400 }
      );
    }

    // Setup Nodemailer transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
    });

    // Email content
    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: process.env.GMAIL_USER,
      subject: "New Form Submission",
      text: `
        Name: ${name}
        Email: ${email}
        Phone: ${phone}
        Role: ${role}
        City: ${city}
        State: ${state}
        Country: ${country}
        Organization: ${organization}
        Years of Experience: ${yearsOfExperience || "N/A"}
        LinkedIn Profile: ${linkedInProfile || "N/A"}

      `,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    // Return success response
    return NextResponse.json({
      message: "Your details have been submitted successfully",
    });
  } catch (error) {
    console.error("Error sending email:", error);

    // Handle error gracefully
    const errorMessage =
      error instanceof Error ? error.message : "Unexpected error occurred";

    return NextResponse.json(
      { message: `Error sending email: ${errorMessage}`, error },
      { status: 500 }
    );
  }
}

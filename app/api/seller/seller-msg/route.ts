import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import SellerMsg from "@/models/SellerMsg";
import User from "@/models/User";

export async function POST(req: NextRequest) {
  try {    
    await connectToDatabase();

    const { email, sellerName, message } = await req.json();
    if (!email || !sellerName || !message)
      return NextResponse.json({ error: "email, sellerName, and message are required" },{ status: 400 },);

    const normalizedEmail = email.toLowerCase();

    const exsistingMsg = await SellerMsg.findOne({ email: normalizedEmail });
    if (exsistingMsg)
      return NextResponse.json({ error: "Message already sent" }, { status: 400 } );
    
    const exsistingUser = await User.findOne({ email: normalizedEmail, role: "seller",});
    if (exsistingUser)
      return NextResponse.json({ error: "already a seller" }, { status: 400 });

    const SellerMSG = new SellerMsg({ email: normalizedEmail, sellerName, message });
    await SellerMSG.save();

    return NextResponse.json({ message: "message sent successfully" },{ status: 201 },);
  } catch (err) {
    console.log("an error occured" ,err);
    return NextResponse.json({error:"Server Error"}, {status: 500});
  }
}

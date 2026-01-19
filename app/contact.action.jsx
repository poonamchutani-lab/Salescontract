"use server";
import db from '@/app/lib/db'; 
export const contactAction=async (formData) => {
    const econtractno=formData.get("contractno");
    const euname=formData.get("uname");
    const eemail=formData.get("email");
    const ephone=formData.get("phone");
    const epassportno=formData.get("passportno");
    const emsg=formData.get("msg");

    await db.execute("insert into scontract(contractno,uname,email,phone,passportno,msg) values(?,?,?,?,?,?)",
        [econtractno,euname,eemail,ephone,epassportno,emsg]
    );
};

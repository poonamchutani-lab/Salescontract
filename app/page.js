import Image from "next/image";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faFileContract } from '@fortawesome/free-solid-svg-icons';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import { faPhone } from '@fortawesome/free-solid-svg-icons';
import { faPassport } from '@fortawesome/free-solid-svg-icons';
import db from '@/app/lib/db'; // Adjust the import path as necessary
import { NextResponse } from 'next/server';
import { contactAction } from "./contact.action";


export default function Home() {
  return (
    <div>

    <h1 className ="head1">Cottage Industries Exposition Ltd</h1>
    <div className ="form-box">


        <form action={contactAction}>

        <label htmlFor="contractno">
                <FontAwesomeIcon icon={faFileContract} />
                Sales Contract No.
            </label>
            <input type="text" id="contractno" 
                   name="contractno"  required className="border p-2" />

 


            <label htmlFor="uname">
                <FontAwesomeIcon icon={faUser} />
                Customer Name
            </label>
            <input type="text" id="uname" 
                   name="uname" required   className="border p-2"/>

            <label htmlFor="email">
                <FontAwesomeIcon icon={faEnvelope} />
                Email Address
            </label>
            <input type="email" id="email" 
                   name="email" required className="border p-2"/>


            <label htmlFor="phone">
                <FontAwesomeIcon icon={faPhone} />
                Telephone No.
            </label>
            <input type="tel" id="phone" 
                   name="phone" required className="border p-2"/>


            <label htmlFor="passportno">
                <FontAwesomeIcon icon={faPassport} />
                Passport No.
            </label>
            <input type="tel" id="passportno" 
                   name="passportno" required className="border p-2"/>



            

            <label htmlFor="msg">
                <i className="fa-solid fa-comments" 
                   style={{marginRight : '3px' }}></i>
                Comments:
            </label>


            <textarea id="msg" name="msg" 
                      rows="4" cols="10" required className="border p-2">
            </textarea>
            <button type="submit" >
                Submit
            </button>

        </form>
    </div>


</div>

  );
}


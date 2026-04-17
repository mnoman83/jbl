import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Toaster(props: any) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [msg, setMsg] = useState(props.msg)

    return (
        <div>
            {msg === "success" ? toast.success('Success Notification !', {
                position: toast.POSITION.TOP_LEFT
            }) : toast.error('Error Notification !', {
                position: toast.POSITION.TOP_LEFT
            })}
            <ToastContainer />
        </div>
    );
}
export default Toaster;
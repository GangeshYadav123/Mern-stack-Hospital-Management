import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { Context } from "../main";

const MyAppointments = () => {
    const { isAuthenticated } = useContext(Context);
    const [appointments, setAppointments] = useState([]);

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const { data } = await axios.get(
                    "http://localhost:4000/api/v1/appointment/myall",
                    { withCredentials: true }
                );
                setAppointments(data.appointments);
            } catch (error) {
                console.log("Error fetching appointments:", error);
            }
        };
        fetchAppointments();
    }, []);

    if (!isAuthenticated) {
        return <Navigate to={"/login"} />;
    }

    return (
        <section className="page appointments-page">
            <div className="container">
                <h1 className="form-title">My Appointments</h1>
                <div className="banner">
                    {appointments && appointments.length > 0 ? (
                        <table>
                            <thead>
                                <tr>
                                    <th>Doctor</th>
                                    <th>Date</th>
                                    <th>Department</th>
                                    <th>Status</th>
                                    <th>Visited</th>
                                </tr>
                            </thead>
                            <tbody>
                                {appointments.map((appointment) => (
                                    <tr key={appointment._id}>
                                        <td>{`${appointment.doctor.firstName} ${appointment.doctor.lastName}`}</td>
                                        <td>{appointment.appointment_date.substring(0, 16)}</td>
                                        <td>{appointment.department}</td>
                                        <td>
                                            <span
                                                className={
                                                    appointment.status === "Pending"
                                                        ? "value-pending"
                                                        : appointment.status === "Accepted"
                                                            ? "value-accepted"
                                                            : "value-rejected"
                                                }
                                            >
                                                {appointment.status}
                                            </span>
                                        </td>
                                        <td>{appointment.hasVisited ? "Yes" : "No"}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <h1>No Appointments Found!</h1>
                    )}
                </div>
            </div>
        </section>
    );
};

export default MyAppointments;

import React from 'react'

export default function Task3_AdminDashboard() {
    return (
        <div>
            <hr />
            <h2>Task 3. Admin Dashboard</h2>

            <nav>
                <h2>Admin Panel</h2>
                <i className='bi bi-person-circle'></i> Admin
            </nav>

            <div>
                <h3>Sidebar</h3>

                <p><i className='bi bi-house'></i> Dashboard</p>
                <p><i className='bi bi-people'></i> Student</p>
                <p><i className='bi bi-book'></i> Book</p>
                <p><i className='bi bi-person'></i> Trainers</p>
                <p><i className='bi bi-collection'></i> Batches</p>
            </div>
            <div>
                <h2>Dashboard Overview</h2>

                <div>
                    <h3><i className='bi bi-people'></i> Total Student</h3>
                    <h2>1200</h2>
                </div>
                <div>
                    <h3><i className='bi bi-book'></i>Courses</h3>
                    <h2>15</h2>
                </div>
                <div>
                    <h3><i className="bi bi-person"></i> Trainers</h3>
                    <h2>25</h2>
                </div>

                <div>
                    <h3><i className="bi bi-collection"></i> Batches</h3>
                    <h2>30</h2>
                </div>
            </div>
        </div>
    )
}

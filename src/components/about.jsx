import React from 'react';
import profileImg from '../assets/beo.jpg';

function About() {
    return (
        <div className="about-section">
            <img src={profileImg} alt="Ảnh đại diện" className="profile-image" />
            <h2>Hi! It's me :3</h2>
            <p className="bio">
                I'm just a beginner in making a profolio using React. Please forgive me and feel free to have a look. Thank you!!!
            </p>

            <div className="content">
                <div>
                    <h2>WORK EXPERIENCE</h2>
                    <div>
                        <div class="bold">Home tutor</div>
                        <div>02/2023 - 06/2025</div>
                    </div>
                    <div class>
                        <span class="bold">Tri Duc Tutoring Office - </span>
                        <span>Ho Chi Minh City, Vietnam</span>
                    </div>
                    <div>
                        <div>Assisted students in homework completion for improved
                            understanding of topics taught in school.
                            Supported students to identify problems and correct them.
                        </div>
                    </div>
                    <hr></hr>
                    <div>
                        <div class="bold">Internship</div>
                        <div>07/2025 - 09/2025</div>
                    </div>
                    <div>
                        <div class="bold">Dien Quang Hi-Tech Company -</div>
                        <span>Ho Chi Minh City, Vietnam</span>
                    </div>
                    <div>
                        <div>Tested and reported on lamp samples for photometric
                            parameters, component temperatures, and PCB layouts.
                            Performed safety checks of the lamp samples.</div>
                    </div>
                </div>
                <div className="content-widget">
                    <h2>SKILLS</h2>
                    <div>Language: English, Japanese</div>
                    <div>Programming Language: C/C++, Python, JavaScript,...</div>
                    <div>Others: Adobe Premier Pro, MS Office,...</div>
                    <hr></hr>
                    <h2>PERSONAL INFORMATION</h2>
                    <div>
                        <div>
                            <span class="bold">Date of Birth: </span>
                            <span>June 12th, 2004</span>
                        </div>
                        <div>
                            <span class="bold">Interests: </span>
                            <span>Technology, Sports, Content Creator,...</span>
                        </div>
                        <div><span class="bold">YouTube Channel: </span>
                            <span>
                                <a href="https://www.youtube.com/@luulaby1206">Luulaby</a>
                            </span>
                        </div>
                    </div>
                </div>
                <div className="content-widget">
                    <h2>EDUCATION</h2>
                    <div class="info-black">
                        <span class="bold">Fourth-year Student: </span>
                        <span>Physics & Engineering Physics,</span>
                        <div>09/2022 - Current</div>
                    </div>
                    <div class="info-black">
                        <span class="bold">VNUHCM - University of Science - </span>
                        <span>Vietnam</span>
                    </div>
                    <div class="info-black">
                        <span class="bold">Major: </span>
                        <span>Electronic physical technology and informatics</span>
                    </div>
                    <div class="info-black">
                        <span class="bold">Recent Semester's GPA:</span>
                        <span>3.5/4.0</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;
import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, HRFlowable
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT

def build_pdf():
    pdf_filename = "RAJAANJAN-SOFTWARE_DEVELOPER.pdf"
    
    # Precise margins to fit on 1 single page perfectly
    margin = 32
    doc = SimpleDocTemplate(
        pdf_filename,
        pagesize=letter,
        leftMargin=margin,
        rightMargin=margin,
        topMargin=margin,
        bottomMargin=margin
    )
    
    styles = getSampleStyleSheet()
    
    # Exact colors from document
    navy_blue = colors.HexColor('#254E7A')
    dark_text = colors.HexColor('#111827')
    link_blue = colors.HexColor('#1D4ED8')
    
    title_style = ParagraphStyle(
        'HeaderTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=18,
        leading=22,
        alignment=TA_CENTER,
        textColor=navy_blue
    )
    
    subtitle_style = ParagraphStyle(
        'HeaderSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10.5,
        leading=13.5,
        alignment=TA_CENTER,
        textColor=dark_text
    )
    
    contact_style = ParagraphStyle(
        'HeaderContact',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11.5,
        alignment=TA_CENTER,
        textColor=dark_text
    )
    
    section_heading_style = ParagraphStyle(
        'SectionHeading',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10,
        leading=13,
        alignment=TA_LEFT,
        textColor=navy_blue,
        spaceAfter=1
    )
    
    body_style = ParagraphStyle(
        'BodyTextCustom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11.5,
        textColor=dark_text,
        alignment=TA_LEFT
    )
    
    bullet_style = ParagraphStyle(
        'BulletCustom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.2,
        leading=11,
        textColor=dark_text,
        leftIndent=10,
        firstLineIndent=-6,
        spaceAfter=1
    )

    story = []
    
    # Header Section
    story.append(Paragraph("RAJA ANJAN R.E", title_style))
    story.append(Spacer(1, 2))
    story.append(Paragraph("Java | Full Stack Developer (Fresher)", subtitle_style))
    story.append(Spacer(1, 2))
    
    contact_text = (
        "Cuddalore, Tamil Nadu &nbsp;|&nbsp; +91-9677528100 &nbsp;|&nbsp; "
        f"<a href='mailto:rajaanjan1234@gmail.com' color='{link_blue.hexval()}'>rajaanjan1234@gmail.com</a><br/>"
        f"Portfolio: <a href='https://portfolio-five-omega-h8kt0cx0ef.vercel.app' color='{link_blue.hexval()}'>portfolio-five-omega-h8kt0cx0ef.vercel.app</a> &nbsp;|&nbsp; "
        f"GitHub: <a href='https://github.com/rajaanjan46' color='{link_blue.hexval()}'>github.com/rajaanjan46</a> &nbsp;|&nbsp; "
        f"LinkedIn: <a href='https://linkedin.com/in/raja-anjan-r-e' color='{link_blue.hexval()}'>linkedin.com/in/raja-anjan-r-e</a>"
    )
    story.append(Paragraph(contact_text, contact_style))
    story.append(Spacer(1, 5))
    
    # EXECUTIVE SUMMARY Section
    story.append(Paragraph("EXECUTIVE SUMMARY", section_heading_style))
    story.append(HRFlowable(width="100%", thickness=0.8, color=navy_blue, spaceBefore=1, spaceAfter=3))
    exec_summary_text = (
        "Software Developer with strong knowledge of Java, Object-Oriented Programming (OOP), Data Structures & Algorithms (DSA), "
        "and Full Stack Development. Experienced in building scalable web applications using Spring Boot, React.js, Node.js, Express.js, "
        "MongoDB, and MySQL. Passionate about solving real-world problems, writing clean, maintainable code, and continuously learning modern software technologies."
    )
    story.append(Paragraph(exec_summary_text, body_style))
    story.append(Spacer(1, 5))
    
    # EDUCATION Section
    story.append(Paragraph("EDUCATION", section_heading_style))
    story.append(HRFlowable(width="100%", thickness=0.8, color=navy_blue, spaceBefore=1, spaceAfter=3))
    
    edu1 = "<b>Bachelor of Engineering – Computer Science and Engineering</b> &nbsp;|&nbsp; <i>R P Sarathy Institute of Technology, Salem, Tamil Nadu</i> &nbsp;|&nbsp; <i>2022 – 2026</i>"
    edu2 = "<b>Higher Secondary Certificate (HSC)</b> &nbsp;|&nbsp; <i>Government Boys Higher Secondary School, Cuddalore</i> &nbsp;|&nbsp; <i>2021 – 2022</i>"
    edu3 = "<b>Secondary School Leaving Certificate (SSLC)</b> &nbsp;|&nbsp; <i>Government Boys Higher Secondary School, Cuddalore</i> &nbsp;|&nbsp; <i>2019 – 2020</i>"
    
    story.append(Paragraph(edu1, body_style))
    story.append(Spacer(1, 1.5))
    story.append(Paragraph(edu2, body_style))
    story.append(Spacer(1, 1.5))
    story.append(Paragraph(edu3, body_style))
    story.append(Spacer(1, 5))
    
    # TECHNICAL SKILLS Section
    story.append(Paragraph("TECHNICAL SKILLS", section_heading_style))
    story.append(HRFlowable(width="100%", thickness=0.8, color=navy_blue, spaceBefore=1, spaceAfter=3))
    
    skills_data = [
        ("Languages:", "Java, JavaScript, SQL"),
        ("Core CS Fundamentals:", "Data Structures & Algorithms, OOP, Computer Networks"),
        ("Frontend:", "React.js, HTML5, CSS3, Responsive Web Design"),
        ("Backend:", "Spring Boot, Spring Data JPA, Node.js, Express.js, REST API Design"),
        ("Database:", "MySQL, MongoDB"),
        ("Tools & Practices:", "Git, GitHub, Postman, VS Code, JWT Authentication, Agile/SDLC basics")
    ]
    
    for label, val in skills_data:
        text = f"<b>{label}</b> {val}"
        story.append(Paragraph(text, body_style))
        story.append(Spacer(1, 1))
        
    story.append(Spacer(1, 4))
    
    # PROJECTS Section
    story.append(Paragraph("PROJECTS", section_heading_style))
    story.append(HRFlowable(width="100%", thickness=0.8, color=navy_blue, spaceBefore=1, spaceAfter=3))
    
    projects_list = [
        {
            "name": "Course Enrolment System",
            "tech": f"<b>Tech Stack:</b> Java | Spring Boot | MySQL / <a href='https://github.com/rajaanjan46/Course-Registration-System' color='{link_blue.hexval()}'>GitHub</a>",
            "bullets": [
                "Developed a Course Enrolment System using Java, Spring Boot, and MySQL to manage student registrations and course enrolments.",
                "Designed and implemented RESTful APIs for student, instructor, and course management.",
                "Performed CRUD operations using Spring Data JPA and MySQL.",
                "Applied Object-Oriented Programming principles to build a modular backend.",
                "Tested APIs using Postman."
            ]
        },
        {
            "name": "WhatsApp Clone",
            "tech": f"<b>Tech Stack:</b> MERN Stack (React.js, Node.js, Express.js, MongoDB) | Socket.IO / <a href='https://github.com/rajaanjan46/Whatsapp-Clone.git' color='{link_blue.hexval()}'>GitHub</a>",
            "bullets": [
                "Developed a real-time messaging application using React.js, Node.js, Express.js, MongoDB, and Socket.IO.",
                "Implemented JWT Authentication and Authorization.",
                "Designed RESTful APIs for user management and chat services.",
                "Integrated Socket.IO for instant messaging.",
                "Built a responsive user interface."
            ]
        },
        {
            "name": "Amazon Clone",
            "tech": f"<b>Tech Stack:</b> MERN Stack (React.js, Node.js, Express.js, MongoDB) / <a href='https://github.com/rajaanjan46/Amazon-Clone' color='{link_blue.hexval()}'>GitHub</a> | <a href='https://amazon-clone-gamma-gold.vercel.app/' color='{link_blue.hexval()}'>Live Demo</a>",
            "bullets": [
                "Built a full-stack e-commerce application using React.js, Node.js, Express.js, and MongoDB.",
                "Developed REST APIs for products, cart, and orders.",
                "Implemented JWT Authentication.",
                "Integrated MongoDB for efficient data storage.",
                "Designed a responsive React interface."
            ]
        },
        {
            "name": "Real-Time Crypto Market Pulse",
            "tech": f"<b>Tech Stack:</b> React.js | REST APIs / <a href='https://github.com/rajaanjan46/Real-Time-Crypto-Market-Pulse.git' color='{link_blue.hexval()}'>GitHub</a> | <a href='https://real-time-crypto-market-pulse-awmm.vercel.app/' color='{link_blue.hexval()}'>Live Demo</a>",
            "bullets": [
                "Developed a cryptocurrency tracking application using React.js.",
                "Integrated external REST APIs.",
                "Displayed live cryptocurrency prices.",
                "Designed a responsive dashboard."
            ]
        },
        {
            "name": "WealthTrack (Personal Finance Tracker)",
            "tech": f"<b>Tech Stack:</b> React.js | Chart.js / <a href='https://github.com/rajaanjan46/WealthTrack' color='{link_blue.hexval()}'>GitHub</a> | <a href='https://wealth-track-sage.vercel.app' color='{link_blue.hexval()}'>Live Demo</a>",
            "bullets": [
                "Developed a personal finance management application.",
                "Implemented CRUD operations for transactions.",
                "Designed responsive dashboards.",
                "Built a clean and user-friendly interface."
            ]
        }
    ]
    
    for proj in projects_list:
        story.append(Paragraph(f"<b>{proj['name']}</b>", ParagraphStyle('ProjTitle', parent=body_style, fontName='Helvetica-Bold', fontSize=9, leading=12)))
        story.append(Paragraph(proj['tech'], body_style))
        story.append(Spacer(1, 0.5))
        for b in proj['bullets']:
            story.append(Paragraph(f"• {b}", bullet_style))
        story.append(Spacer(1, 2.5))
        
    doc.build(story)
    print("Resume PDF successfully built and replaced!")

if __name__ == '__main__':
    build_pdf()

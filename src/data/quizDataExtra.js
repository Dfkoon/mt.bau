import libraryBookAuthor from '../assets/quizzes/databases/library_book_author.png';

const createMcq = (id, questionEn, answers, correctAnswer) => ({
    id,
    type: 'mcq',
    questionEn,
    options: answers.map((textEn, index) => ({
        id: String.fromCharCode(97 + index),
        textEn
    })),
    correctAnswer,
    marks: 1
});

const createTrueFalse = (id, questionEn, correctAnswer) => ({
    id,
    type: 'tf',
    questionEn,
    options: [],
    correctAnswer,
    marks: 1
});

export const extraQuizData = {
    databases_past_years: {
        id: 'databases_past_years',
        title: 'Databases - Past Year Questions',
        titleAr: 'قواعد بيانات - أسئلة سنوات',
        icon: '🗄️',
        color: '#4CAF50',
        questions: [
            {
                id: 'db1',
                type: 'mcq',
                questionEn: 'What is the primary key of the relation Review?',
                options: [
                    { id: 'a', textEn: 'text' },
                    { id: 'b', textEn: 'email, text' },
                    { id: 'c', textEn: 'text, date, rating' },
                    { id: 'd', textEn: 'email, reputation, text' }
                ],
                correctAnswer: 'c',
                marks: 1.0
            },
            {
                id: 'db2',
                type: 'mcq',
                questionEn: 'What is the correct query to display the maximum salary in each department?<br><pre><code class="language-sql">SELECT department_id, MAX(salary)\nFROM employees\nGROUP BY department_id</code></pre>',
                options: [
                    { id: 'a', textEn: 'SELECT department_id, MAX(*) FROM employees GROUP BY department_id' },
                    { id: 'b', textEn: 'SELECT department_id, MAXIMUM(salary) FROM employees GROUP BY department_id' },
                    { id: 'c', textEn: 'SELECT department_id, MAX(salary) FROM employees GROUP BY department_id' },
                    { id: 'd', textEn: 'SELECT department_id, MAX(salary) FROM employees ORDER BY department_id' }
                ],
                correctAnswer: 'c',
                marks: 1.0
            },
            {
                id: 'db3',
                type: 'mcq',
                questionEn: 'Which of the following statements is TRUE?',
                options: [
                    { id: 'a', textEn: 'Every employee is assigned to more than one automobile' },
                    { id: 'b', textEn: 'May be employee has a reference' },
                    { id: 'c', textEn: 'Every automobile is assigned to an employee' },
                    { id: 'd', textEn: 'A reference may or may not belong to an employee' }
                ],
                correctAnswer: 'd',
                marks: 1.0
            },
            {
                id: 'db4',
                type: 'mcq',
                questionEn: 'Which of the following relational schemas is correct when mapping the USE relationship?',
                options: [
                    { id: 'a', textEn: 'USE(number, id, hours)' },
                    { id: 'b', textEn: 'USE(employee.id, machinery.id, hours)' },
                    { id: 'c', textEn: 'USE(employee.id, number, hours)' },
                    { id: 'd', textEn: 'USE(number, employee.id, machinery.id, hours)' }
                ],
                correctAnswer: 'd',
                marks: 1.0
            },
            {
                id: 'db5',
                type: 'mcq',
                questionEn: 'Which of the following relations is the correct relational schema when mapping entity B in the E-R model?',
                options: [
                    { id: 'a', textEn: 'B(s1, b1, x, y)' },
                    { id: 'b', textEn: 'B(s1, b1)' },
                    { id: 'c', textEn: 'B(s1, s2, b1, b2, x, y, c2)' },
                    { id: 'd', textEn: 'B(s1, s2, b1, x, y)' }
                ],
                correctAnswer: 'b',
                marks: 1.0
            },
            {
                id: 'db6',
                type: 'mcq',
                questionEn: 'Which min-max notation is consistent with the relationship between Library book and Author?',
                image: libraryBookAuthor,
                options: [
                    { id: 'a', textEn: '(1..*), (0..*)' },
                    { id: 'b', textEn: '(1..*), (1..*)' },
                    { id: 'c', textEn: '(1..*), (1..1)' },
                    { id: 'd', textEn: '(0..*), (0..*)' },
                    { id: 'e', textEn: '(0..*), (1..*)' }
                ],
                correctAnswer: 'b',
                marks: 1.0
            }
        ]
    },
    df_network_forensics_ch1_midterm: {
        id: 'df_network_forensics_ch1_midterm',
        title: 'Midterm - Chapter 1: Computer Forensics',
        titleAr: 'ميد - الفصل الأول: التحقيقات الجنائية الرقمية',
        icon: 'doc',
        color: '#00897B',
        forceEnglish: true,
        questions: [
            createMcq('dfnf-c1-q1', 'Which international organization was formed in 1995 to provide a forum for global law enforcement agencies to exchange information on cyber crime investigations?', [
                'FBI CART',
                'International Organization on Computer Evidence (IOCE)',
                'Regional Computer Forensic Laboratory (RCFL)',
                'International Forensic Science Symposium'
            ], 'b'),
            createMcq('dfnf-c1-q2', 'In which year was the first FBI Regional Computer Forensic Laboratory (RCFL) established for the examination of digital evidence?', [
                '1984',
                '1993',
                '1998',
                '2000'
            ], 'd'),
            createMcq('dfnf-c1-q3', 'What is the overall objective of all computer forensic phases (preservation, identification, extraction, interpretation, and documentation)?', [
                'To format hard drives and erase temporary files',
                'To detect a computer incident, identify the intruder, and prosecute the perpetrator in a court of law',
                'To replace physical forensic science completely',
                'To examine original evidence directly without creating copies'
            ], 'b'),
            createMcq('dfnf-c1-q4', 'Which branch of forensic science deals with the identification of human skeletal remains?', [
                'Forensic Pathology',
                'Forensic Entomology',
                'Forensic Anthropology',
                'Digital Forensics'
            ], 'c'),
            createMcq('dfnf-c1-q5', 'During which computer forensic methodology activity must the examiner extract volatile data from the copy made from the original evidence because it can be lost at any point?', [
                'Preservation',
                'Identification',
                'Extraction',
                'Documentation'
            ], 'c'),
            createMcq('dfnf-c1-q6', 'Which test performed after collecting evidence determines the source of the evidence?', [
                'Reliability',
                'Authenticity',
                'Preservation',
                'Enumeration'
            ], 'b'),
            createMcq('dfnf-c1-q7', 'Why must the original disk NOT be tampered with during the forensic investigation steps?', [
                'Because it might change the time stamps',
                'Because MD5 cannot run on duplicate copies',
                'Because original disks cannot be stored in secure locations',
                'Because chain of custody applies only to paper documents'
            ], 'a'),
            createMcq('dfnf-c1-q8', 'What is the final step (Step 14) in the Key Steps in a Forensic Investigation?', [
                'Generate an MD5 checksum on the images',
                'Create two bit-stream copies of the evidence',
                'If required, attend court and testify as an expert witness',
                'Obtain a court warrant for seizure'
            ], 'c'),
            createMcq('dfnf-c1-q9', 'In the CIA Triad concept highlighted by the instructor, which principle ensures that digital evidence has not been altered or tampered with?', [
                'Confidentiality',
                'Integrity',
                'Availability',
                'Authentication'
            ], 'b'),
            createTrueFalse('dfnf-c1-q10', 'Using forensic tools alone is sufficient for a forensic practitioner without knowing how underlying technology works or how data is arranged.', 'False'),
            createTrueFalse('dfnf-c1-q11', 'A good forensic investigator should never exceed the knowledge base of the Forensic Investigator (FI).', 'True'),
            createTrueFalse('dfnf-c1-q12', 'Before starting the investigation, the Identification activity requires the examiner to identify the evidence and its location, such as hard disks, removable media, or log files.', 'True')
        ]
    },
    df_network_forensics_ch2_midterm: {
        id: 'df_network_forensics_ch2_midterm',
        title: 'Midterm - Chapter 2: Forensics Lab and Investigation',
        titleAr: 'ميد - الفصل الثاني: مختبر التحقيق الجنائي وإجراءاته',
        icon: 'doc',
        color: '#00897B',
        forceEnglish: true,
        questions: [
            createMcq('dfnf-c2-q1', 'What is a Computer Forensics Lab (CFL)?', [
                'A software utility used only for calculating MD5 hashes',
                'A location designated for conducting computer-based investigation with regard to the collected evidence, housing instruments, tools, suspect media, and forensics workstations',
                'A portable write-blocking cable used at the crime scene',
                'A legal form that lists multiple pieces of evidence on one page'
            ], 'b'),
            createMcq('dfnf-c2-q2', 'Computer investigations are conducted on which two types of computers?', [
                'Desktop computers and mainframe computers only',
                'A computer used to commit a crime, and a computer that is the target of the crime',
                'Offline computers and virtual machines only',
                'Windows servers and Linux routers only'
            ], 'b'),
            createMcq('dfnf-c2-q3', 'What is the first rule of computer forensics during the Analysis phase?', [
                'To analyze the original hard drive directly to save time',
                'To preserve the original evidence by performing analysis on the duplicate copy',
                'To format the suspect media immediately after imaging',
                'To seize the entire network infrastructure'
            ], 'b'),
            createMcq('dfnf-c2-q4', 'Which of the following is the correct order of recovery of system data according to volatility (from most volatile to least volatile)?', [
                'Backups -> Physical disks -> Virtual memory',
                'Physical disks -> Virtual memory -> Backups',
                'Virtual memory (Swap space/paging files) -> Physical disks -> Backups (offline media)',
                'Virtual memory -> Backups -> Physical disks'
            ], 'c'),
            createMcq('dfnf-c2-q5', 'Which type of evidence custody form lists each piece of evidence on a separate page?', [
                'Multi-evidence form',
                'Single-evidence form',
                'Bit-stream form',
                'Volatility form'
            ], 'b'),
            createMcq('dfnf-c2-q6', 'What is the first step and the final step in setting up a Computer Forensics Lab (CFL)?', [
                'First: Work area considerations; Final: Physical security recommendations',
                'First: Planning and budgeting; Final: Forensics lab licensing',
                'First: Forensics lab licensing; Final: Planning and budgeting',
                'First: Human resource considerations; Final: Work area considerations'
            ], 'b'),
            createMcq('dfnf-c2-q7', 'In an Investigation Team, who is responsible for authorization of a policy or procedure for the investigation process?', [
                'Incident Responder',
                'Decision Maker',
                'Evidence Documenter',
                'Attorney'
            ], 'b'),
            createMcq('dfnf-c2-q8', 'If the evidence gathered by the Computer Forensics Practitioner (CFP) suggests that the suspect has breached company policy rather than committed a crime, where will the CFP hand over the evidence?', [
                'At the corporate enquiry',
                'In criminal court',
                'To the media',
                'To the suspect directly'
            ], 'a'),
            createTrueFalse('dfnf-c2-q9', 'During evidence collection, it is always necessary to seize the entire computer system rather than identifying and copying only relevant data.', 'False'),
            createTrueFalse('dfnf-c2-q10', 'In a good computer investigation, the steps can be repeated and the result obtained is the same every time.', 'True'),
            createTrueFalse('dfnf-c2-q11', 'Write-blockers and media sterilization systems are classified under Computer Forensics Software tools.', 'False')
        ]
    },
    df_network_forensics_ch3_midterm: {
        id: 'df_network_forensics_ch3_midterm',
        title: 'Midterm - Chapter 3: Network Forensics',
        titleAr: 'ميد - الفصل الثالث: التحقيقات الجنائية في الشبكات',
        icon: 'doc',
        color: '#00897B',
        forceEnglish: true,
        questions: [
            createMcq('dfnf-c3-q1', 'Why is recording all network traffic often unfeasible in practice?', [
                'Because recording tools cannot capture Internet protocols',
                'Because recording requires a large amount of resources due to high data volumes',
                'Because network traffic cannot be backed up to secondary media',
                'Because network events only occur during real-time analysis'
            ], 'b'),
            createMcq('dfnf-c3-q2', 'Which task in network forensics is described as the most critical and time-consuming?', [
                'Backing up recorded data to free up media',
                'Capturing packets across a network interface',
                'Analyzing recorded data',
                'Configuring firewall mnemonics'
            ], 'c'),
            createMcq('dfnf-c3-q3', 'Why is human judgment critical even when using automated traffic analysis tools?', [
                'Automated tools cannot read log files at all',
                'There is no foolproof method to separate malicious traffic from genuine traffic, and false positives can occur',
                'Automated tools only work on wireless networks',
                'Human judgment replaces the need to preserve data for future analysis'
            ], 'b'),
            createMcq('dfnf-c3-q4', 'An investigator examines log files repeatedly to reconstruct the sequence of events of an incident that has already occurred and prepare a detailed final report. Which type of analysis is this?', [
                'Real-Time Analysis',
                'Postmortem Analysis',
                'Statistical Data Analysis',
                'Rule-Based Correlation'
            ], 'b'),
            createMcq('dfnf-c3-q5', 'How does Real-Time Analysis differ from Postmortem Analysis according to the material?', [
                'Real-time analysis is performed during an ongoing attack, and time is crucial so the investigator may examine logs only once to evaluate the attack',
                'Real-time analysis is only used after an incident has completely ended',
                'Real-time analysis never generates results simultaneously',
                'Postmortem analysis cannot determine the source of an event'
            ], 'a'),
            createMcq('dfnf-c3-q6', 'Which of the following is listed as an attack specific to wireless networks rather than the general "Most common attacks on networks" list?', [
                'IP Address Spoofing',
                'Session Hijacking',
                'Rogue Access Point Attack',
                'Buffer Overflow'
            ], 'c'),
            createMcq('dfnf-c3-q7', 'Which of the following is listed among the "Most common attacks on networks"?', [
                'Client Misassociation',
                'Honeypot Access Point Attack',
                'Jamming Attack',
                'Man-in-the-Middle Attack'
            ], 'd'),
            createMcq('dfnf-c3-q8', 'What are Indicators of Compromise (IoCs)?', [
                'Physical hardware tools used to block write operations',
                'Digital forensic artifacts that help detect a security incident that has occurred or is ongoing',
                'Legal statutes that prohibit log collection',
                'Encryption schemes used only for email gateways'
            ], 'b'),
            createMcq('dfnf-c3-q9', 'An investigator notices an unusual increase in outbound network traffic. Which IoC example does this match?', [
                'User-agent strings',
                'Unusual outbound network traffic',
                'Log-in anomalies',
                'Increased number of requests for same file'
            ], 'b'),
            createMcq('dfnf-c3-q10', 'A program is communicating over unusual ports while pretending to be legitimate. Which IoC does this represent?', [
                'Network traffic traversing on unusual ports',
                'Uniform Resource Locators (URLs)',
                'User-agent strings',
                'Log-in anomalies'
            ], 'a'),
            createMcq('dfnf-c3-q11', 'In the comparison between the OSI Model and TCP/IP Model, which TCP/IP layer corresponds to the Application, Presentation, and Session layers combined?', [
                'Transport Layer',
                'Internet Layer',
                'Application Layer',
                'Network Access Layer'
            ], 'c'),
            createMcq('dfnf-c3-q12', 'In the TCP/IP Model table for "Where to Look for Evidence," which protocols are listed under the Internet layer?', [
                'TFTP, FTP, NFS, SMTP, SNMP, DNS',
                'TCP and UDP',
                'IP, ICMP, and ARP',
                'Ethernet, PPP, SLIP, and RARP'
            ], 'c'),
            createMcq('dfnf-c3-q13', 'Under "Where to Look for Evidence," which network devices/logs are associated with the Network Access layer?', [
                'Routers and Switches',
                'Servers/Desktops and Databases',
                'Anti-virus and Business Applications',
                'Only VPN appliances'
            ], 'a'),
            createMcq('dfnf-c3-q14', 'Which type of network-based evidence refers to actual packets stored (such as packet capture or PCAP files) and analyzed with tools like tcpdump or Wireshark?', [
                'Session Data',
                'Full Content Data',
                'Alert Data',
                'Statistical Data'
            ], 'b'),
            createMcq('dfnf-c3-q15', 'Which type of network-based evidence summarizes a conversation between two network entities, including source/destination IPs and ports, session start time, and amount of information exchanged?', [
                'Full Content Data',
                'Session Data',
                'Alert Data',
                'Statistical Data'
            ], 'b'),
            createMcq('dfnf-c3-q16', 'Which tools are mentioned as triggering Alert Data by examining network traffic for IoCs?', [
                'Fsum and PGP',
                'Snort IDS and Suricata',
                'NSM and SmartView Tracker',
                'sfc and certutil'
            ], 'b'),
            createMcq('dfnf-c3-q17', 'Which type of network-based evidence provides overall summaries/profiles such as timestamps related to conversations, protocols and services used, average packet size, and average packet rate?', [
                'Statistical Data',
                'Session Data',
                'Full Content Data',
                'Alert Data'
            ], 'a'),
            createMcq('dfnf-c3-q18', 'What is a basic problem with log files as evidence?', [
                'They cannot store user activity on a network',
                'They can be easily tampered with, and an attacker can easily insert false entries',
                'They are automatically admissible in court without criteria',
                'They only exist in binary format'
            ], 'b'),
            createMcq('dfnf-c3-q19', 'According to the legal criteria for admissibility of logs, do logs created after an incident begins qualify under the business records exception?', [
                'Yes, always if stored in a secure location',
                'No, logs instituted after the commencement of an incident do not qualify under the business records exception',
                'Yes, if they contain random compilations of data',
                'Only if they are printed on paper'
            ], 'b'),
            createMcq('dfnf-c3-q20', 'What is the process called when a "custodian or other qualified witness" testifies to the accuracy and integrity of the logs?', [
                'Correlation',
                'Authentication',
                'Masking',
                'Enumeration'
            ], 'b'),
            createMcq('dfnf-c3-q21', 'Must the custodian testifying about log accuracy and integrity be the programmer who wrote the logging software?', [
                'Yes, only the original programmer can testify',
                'No, the custodian need not be the programmer who wrote the logging software, but must be able to testify on what system is used, where the software came from, and how/when records are produced',
                'Yes, unless the software is a trade secret',
                'No, testimony is not required if hashes are used'
            ], 'b'),
            createMcq('dfnf-c3-q22', 'If an investigator claims a machine has been penetrated, how are log entries from that point viewed legally?', [
                'They are automatically treated as indisputable proof',
                'Log entries from that point are inherently suspected',
                'They replace the need for any witness testimony',
                'They are exempt from any security breach impeachment'
            ], 'b'),
            createMcq('dfnf-c3-q23', 'In a civil lawsuit against alleged hackers, what can happen regarding anything in an organization\'s own records that would tend to exculpate the perpetrators?', [
                'It cannot be introduced under any circumstance',
                'It can be used against the organization',
                'It is automatically classified as a trade secret',
                'It invalidates all other evidence in the case'
            ], 'b'),
            createMcq('dfnf-c3-q24', 'When is a printout of a disk or tape record considered an original copy of a log file according to the slides?', [
                'Never; printouts are never considered original copies',
                'Unless and until judges and jurors come equipped with computers that have USB or SCSI interfaces',
                'Only when encrypted with PGP',
                'Only when generated by a router'
            ], 'b'),
            createMcq('dfnf-c3-q25', 'Which guideline for ensuring log file credibility and usability states: "Synchronize the computers\' clocks to accurately correlate actions and activities logged on different computers on the network"?', [
                'Log Everything',
                'Synchronize Time',
                'Use Multiple Sensors',
                'Control access to log file'
            ], 'b'),
            createMcq('dfnf-c3-q26', 'Which Windows command is shown in the slides for checking system files (sfc)?', [
                'arp -a',
                'sfc /scannow',
                'fsum.exe -md5',
                'netstat -an'
            ], 'b'),
            createMcq('dfnf-c3-q27', 'Which Windows command is shown in the slides to compute the SHA256 hash of kernel32.dll?', [
                'certutil -hashfile C:\\Windows\\System32\\kernel32.dll SHA256',
                'fsum -sha256 C:\\Windows\\System32\\kernel32.dll',
                'sfc /verifyonly kernel32.dll',
                'certutil -verify kernel32.dll SHA256'
            ], 'a'),
            createMcq('dfnf-c3-q28', 'To prove log files are authentic in their default state if a server has been compromised, where should logs be moved?', [
                'First moved to a master server and then moved offline to secondary storage media such as a portable disk',
                'Directly to a public network share',
                'Only kept inside the compromised server\'s memory',
                'Deleted and recreated from scratch'
            ], 'a'),
            createMcq('dfnf-c3-q29', 'Which encryption scheme is explicitly mentioned to maintain log file integrity?', [
                'PGP (or other public-key encryption scheme)',
                'ROT13',
                'NSM',
                'ARP'
            ], 'a'),
            createMcq('dfnf-c3-q30', 'What is FSUM described as in the material?', [
                'A graphical firewall log viewer for Check Point',
                'A command line utility for file integrity verification offering a choice of 13 hash and checksum functions',
                'A Juniper intrusion detection engine',
                'A DHCP server audit log folder'
            ], 'b'),
            createMcq('dfnf-c3-q31', 'What is event correlation?', [
                'Relating a set of events that occurred in a predefined interval of time and analyzing how they may add up to a bigger event',
                'Deleting duplicate entries from a single log file',
                'Capturing raw PCAP packets without time intervals',
                'Setting file permissions on system32'
            ], 'a'),
            createMcq('dfnf-c3-q32', 'Which of the following is listed as one of the steps in event correlation?', [
                'Event aggregation',
                'Bit-stream imaging',
                'Media sterilization',
                'Port knocking'
            ], 'a'),
            createMcq('dfnf-c3-q33', 'An organization uses Microsoft Windows on clients, and a Linux-based firewall and email gateway. Which type of event correlation applies?', [
                'Same-Platform Correlation',
                'Cross-Platform Correlation',
                'Open-Port-Based Correlation',
                'Codebook-Based Correlation'
            ], 'b'),
            createMcq('dfnf-c3-q34', 'Which event correlation approach constructs a graph with system components as nodes and dependencies between them as edges?', [
                'Rule-Based Approach',
                'Graph-Based Approach',
                'Field-Based Approach',
                'Route Correlation'
            ], 'b'),
            createMcq('dfnf-c3-q35', 'In which event correlation approach are events correlated according to condition -> action rules?', [
                'Rule-Based Approach',
                'Neural Network-Based Approach',
                'Bayesian Correlation',
                'Vulnerability-Based Approach'
            ], 'a'),
            createMcq('dfnf-c3-q36', 'Which event correlation approach predicts what an attacker can do next after an attack by studying statistics and probability theory, and uses only two variables?', [
                'Open-Port-Based Correlation',
                'Bayesian Correlation',
                'Time (Clock Time) or Role-based Approach',
                'Codebook-Based Approach'
            ], 'b'),
            createMcq('dfnf-c3-q37', 'Which event correlation approach is used to extract information on the attack route and single out other attack data?', [
                'Route Correlation',
                'Field-Based Approach',
                'Codebook-Based Approach',
                'Automated Field Correlation'
            ], 'a'),
            createMcq('dfnf-c3-q38', 'Where are IoCs generally found within logs according to LO#04?', [
                'In the metadata of logs',
                'Only in printed reports',
                'In the physical cables',
                'Only in boot disks'
            ], 'a'),
            createMcq('dfnf-c3-q39', 'What does Cisco Firewall use as identifiers to represent the severity of an event?', [
                'Colors (Red, Orange, Blue)',
                'Mnemonics',
                'User Flags (High, Medium, Low)',
                'Event IDs 00 through 50+'
            ], 'b'),
            createMcq('dfnf-c3-q40', 'In Cisco firewall log details, which six items are listed as included in the log format?', [
                'Date and time, Mnemonic message, Firewall action, Source IP address and port, Destination IP address and port, and Type of request',
                'Log ID, User Flag, NAT Src Port, Bytes In, Bytes Out, and Roles',
                'Origin, Action, Service, Info, Confidence Level, and CVE List',
                'ID, Date, Time, Description, Host Name, and MAC Address'
            ], 'a'),
            createMcq('dfnf-c3-q41', 'In Check Point Log Viewer color coding, what does Orange signify?', [
                'Connection attempts blocked by the firewall according to security policy',
                'Traffic detected as suspicious, but accepted by the firewall (Warning message)',
                'Traffic accepted by the firewall (Information)',
                'A virus detected in an email'
            ], 'b'),
            createMcq('dfnf-c3-q42', 'In Check Point Log Viewer icons, what does a red circle/icon for "Connection Dropped" or "Connection Rejected" represent versus green?', [
                'Green is used for traffic accepted/allowed/encrypted/decrypted actions (such as Connection Accepted, URL Allowed, Mail Allowed), while red represents blocked/dropped/rejected/filtered/virus actions',
                'Green always means a warning and red always means an informational message',
                'Colors are chosen randomly by the user',
                'Red is used only for Mail Allowed'
            ], 'a'),
            createMcq('dfnf-c3-q43', 'What is the default threshold in Juniper IDS when the system logs events for memory usage, CPU usage, disk space usage, or maximum number of active sessions?', [
                '50%',
                '75%',
                '90%',
                '100%'
            ], 'b'),
            createMcq('dfnf-c3-q44', 'Which built-in feature stores Juniper IDS event logs, and which viewer do investigators need to view and analyze them?', [
                'SmartConsole and SmartView Tracker',
                'Network and Security Manager (NSM) and the NSM log viewer',
                'Fsum and PGP',
                'Check Point Log Viewer and sfc'
            ], 'b'),
            createMcq('dfnf-c3-q45', 'In the Juniper IDS log example screenshot (Figure 8.4), which attack type is shown in the attack field?', [
                'HTTP:XSS:HTML-SCRIPT-IN-URL-PR',
                'MS08-015',
                'Land Attack',
                'Teardrop'
            ], 'a'),
            createMcq('dfnf-c3-q46', 'Which sequence of steps is shown to view and access logs in Check Point IPS?', [
                'Go to SmartDashboard -> click SmartConsole -> select SmartView Tracker -> select Network & Endpoint tab -> expand Predefined -> Network Security Blades -> IPS Blade -> double-click All',
                'Run arp -a -> open Notepad -> run sfc /scannow',
                'Open NSM -> select Rule # -> export to C:\\Windows\\System32\\dhcp',
                'Open Fsum -> select MD5 -> view SmartView Tracker'
            ], 'a'),
            createMcq('dfnf-c3-q47', 'Which command is used in Windows to view the ARP table to gather evidence of IP addresses associated with MAC addresses?', [
                'arp -a',
                'fsum -a',
                'certutil -arp',
                'sfc /arp'
            ], 'a'),
            createMcq('dfnf-c3-q48', 'In the Router Outgoing Log details (Figure 8.9), how many items are listed in the slides?', [
                '5 items',
                '6 items',
                '7 items (Date, Time, Source IP address, Source-port, URL accessed, URL IP address, Port Used)',
                '8 items'
            ], 'c'),
            createMcq('dfnf-c3-q49', 'Where are DHCP logs saved on DHCP servers according to the material?', [
                'C:\\Windows\\System32\\dhcp',
                'C:\\Windows\\System32\\drivers\\etc',
                '/var/log/dhcpd',
                'C:\\Program Files\\CheckPoint\\logs'
            ], 'a'),
            createMcq('dfnf-c3-q50', 'In the DHCP server log file format table, which Event ID meanings correspond to 10 and 11?', [
                '10: A new IP address was leased to a client; 11: A lease was renewed by a client',
                '10: The log was started; 11: The log was stopped',
                '10: A lease was denied; 11: A lease was deleted',
                '10: DNS update failed; 11: DNS update successful'
            ], 'a')
        ]
    }
};

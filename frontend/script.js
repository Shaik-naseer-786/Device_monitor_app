let currentcompany = '';
let currentfilter = 'all';
let refreshtimer = null;

document.addEventListener('DOMContentLoaded', function() {
    console.log('page is loaded');
    loadcompanies();
    setfilters();
});

// load the companies as i keep the drop down to list the companies
async function loadcompanies() {
    try {
        console.log('loading companies');
        const response = await fetch('http://localhost:5000/api/companies');
        const companies = await response.json();
        console.log('companies loaded:', companies);
        
        const select = document.getElementById('companySelect');
        select.innerHTML = '<option value="">Choose Company</option>';
        
        companies.forEach(company => {
            const option = document.createElement('option');
            option.value = company.id;
            option.textContent = company.name;
            select.appendChild(option);
        });
        
        // if the company is selected shows the current company devices 
        select.addEventListener('change', function() {
            currentcompany = this.value;
            console.log('company selected:', currentcompany);
            if (currentcompany) {
                loaddevices(currentcompany);
                startautorefresh();
            } else {
                stopautorefresh();
                cleardevices();
            }
        });
        
    } catch (error) {
        console.error('error:', error);
    }
}

// here is the function to showing the selected companies devices 
async function loaddevices(companyId) {
    showloading(true);
    console.log('loading devices for particular company:', companyId);
    
    try {
        const response = await fetch(`http://localhost:5000/api/devices?company_id=${companyId}`);
        const devices = await response.json();
        console.log('devices are loaded:', devices);
        
        displaydevices(devices);
        updatetime(); 
        
    } catch (error) {
        console.error('error :', error);
        document.getElementById('devicesContainer').innerHTML = '<div class="error">Error loading devices</div>';
    }
    
    showloading(false);
}

// showing the devices in the ui page
function displaydevices(devices) {
    const container = document.getElementById('devicesContainer');
    
    if (devices.length === 0) {
        container.innerHTML = '<div class="no-devices">No devices found</div>';
        return;
    }
    
    // Filter devices based on current filter
    let filtereddevices = devices;
    if (currentfilter === 'online') {
        filtereddevices = devices.filter(device => device.status === 'online');
    } else if (currentfilter === 'offline') {
        filtereddevices = devices.filter(device => device.status === 'offline');
    }
    
    if (filtereddevices.length === 0) {
        container.innerHTML = '<div class="no-devices">No devices match the filter</div>';
        return;
    }
    
    let html = '';
    filtereddevices.forEach(device => {
        const timeText = device.last_reading ? 
            `Last: ${new Date(device.last_reading).toLocaleTimeString()}` : 
            'No readings';
            
        html += `
            <div class="device-card ${device.status}">
                <div class="device-name">${device.name}</div>
                <div class="device-status status-${device.status}">
                    ${device.status.toUpperCase()}
                </div>
                <div class="last-reading">${timeText}</div>
            </div>
        `;
    });
    
    container.innerHTML = html;
    console.log('devices displayed:', filtereddevices.length);
}

// setting the filters for selecting for if it is online or offline
function setfilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            buttons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            currentfilter = this.getAttribute('data-filter');
            console.log('Filter changed to:', currentfilter);
            
            // Reload devices with new filter
            if (currentcompany) {
                loaddevices(currentcompany);
            }
        });
    });
}

// Show/hide loading
function showloading(show) {
    const loading = document.getElementById('loading');
    if (loading) {
        loading.style.display = show ? 'block' : 'none';
        console.log('loading:', show);
    }
}

// Clear devices display
function cleardevices() {
    document.getElementById('devicesContainer').innerHTML = '';
    document.getElementById('updateTime').textContent = '-';
    console.log('devices cleared');
}

// Update last update time
function updatetime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    
    const timeElement = document.getElementById('updateTime');
    if (timeElement) {
        timeElement.textContent = timeString;
        console.log('time updated :', timeString);
    } else {
        console.error('updatetime not found!');
    }
}

// Added the auto refresh for every 10 seconds
function startautorefresh() {
    stopautorefresh(); 
    
    console.log('Starting auto-refresh every 10 seconds');
    refreshtimer = setInterval(() => {
        console.log('Auto-refresh triggered at:', new Date().toLocaleTimeString());
        if (currentcompany) {
            loaddevices(currentcompany);
        } else {
            console.log('no company selected, skipping refresh');
        }
    }, 10000); // 10 seconds
}

function stopautorefresh() {
    if (refreshtimer) {
        clearInterval(refreshtimer);
        refreshtimer = null;
        console.log('auto-refresh stopped');
    }
}

// manual refresh fun
function refreshNow() {
    console.log('manual refresh');
    if (currentcompany) {
        loaddevices(currentcompany);
    } else {
        console.log('no company selected to refresh');
    }
}

//  keyboard shortcut for manual refresh 
document.addEventListener('keydown', function(event) {
    if (event.key === 'F5') {
        event.preventDefault();
        refreshNow();
    }
});

// Export functions for console debugging
window.refreshNow = refreshNow;
window.stopautorefresh = stopautorefresh;
window.startautorefresh = startautorefresh;
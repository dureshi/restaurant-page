export function loadContact() {
    const container = document.createElement('div');
    container.className = 'contact-container';

    const locationContainer = document.createElement('div');
    locationContainer.className = "contact-info";
    const visitUs = document.createElement('p');
    visitUs.textContent = 'Visit Us';
    const location = document.createElement('p');
    location.textContent = '123 Random Address in the world';

    const contactNumContainer = document.createElement('div');
    contactNumContainer.className = "contact-info";
    const callUs = document.createElement('p');
    callUs.textContent = 'Call Us';
    const contactNum = document.createElement('p');
    contactNum.textContent = '09123456789';

    const emailAddContainer = document.createElement('div');
    emailAddContainer.className = "contact-info";
    const  emailUs = document.createElement('p');
    emailUs.textContent = "Email Us";
    const emailAdd = document.createElement('p');
    emailAdd.textContent = "example@gmail.com";

    emailAddContainer.append(emailUs, emailAdd);
    contactNumContainer.append(callUs, contactNum);
    locationContainer.append(visitUs, location);
    container.append(locationContainer, contactNumContainer, emailAddContainer);

    return container;
}
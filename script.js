document.addEventListener('DOMContentLoaded', () =>{
        const dayInput = document.getElementById('day');
        const monthInput = document.getElementById('month');
        const yearInput = document.getElementById('year');
        const datePicker = document.getElementById('datePicker');
        const calculateBtn = document.getElementById('CalculateBtn');
        const errorMessage = document.getElementById('errorMessage');
        const resultsSection = document.getElementById('resultsSection');
        const birthdayAlert = document.getElementById('birthdayAlert');

        // datePicker.textContent = `${dayInput.value}/${monthInput.value}/${yearInput.value}`

        datePicker.addEventListener('change', ()=> {
            const date = new Date(datePicker.value)
            dayInput.value = date.getDate();
            monthInput.value = date.getMonth() + 1;
            yearInput.value = date.getFullYear();
        })

        function updateDatePicker(){
            const day = dayInput.value;
            const month = monthInput.value;
            const year = yearInput.value;


            if(day && month && year){
                const dateString = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
                datePicker.value = dateString;
            }

            
        }
        dayInput.addEventListener('input', updateDatePicker);
            monthInput.addEventListener('input', updateDatePicker);
            yearInput.addEventListener('input', updateDatePicker)

           


        calculateBtn.addEventListener('click', ()=>{
            if(datePicker.value == ''){
               errorMessage.style.display = 'block'
               errorMessage.innerHTML = 'Please enter or select a date';
               return;
            }
            else{
                resultsSection.style.display = 'block';
                const day = dayInput.value;
                const month = monthInput.value;
                const year = yearInput.value;
                const birthDate = new Date(year, month - 1, day)
                console.log(birthDate)
                
                const presentDate = new Date()

                if (birthDate > presentDate){
                    errorMessage.innerHTML = 'Birthday cannot be greter then today';
                    return;
                }

                let ageDay = presentDate.getDay() - birthDate.getDay();
                let ageMonth = presentDate.getMonth() - birthDate.getMonth()
                let ageYear = presentDate.getFullYear() - birthDate.getFullYear()
               

                if(ageDay < 0){
                   ageMonth--;
                  const prevMonth = new Date(presentDate.getFullYear(), presentDate.getMonth(), 0)
                  ageDay += prevMonth.getDate()

                }

                if(ageMonth < 0){
                    ageYear--;
                    ageMonth += 12
                }

                const totalMonth = (ageYear * 12) + ageMonth
                const totalDays = Math.floor((presentDate - birthDate) / (1000 * 60 * 60 *24))
                const totalWeeks = Math.floor(totalDays / 7);
                const totalHours = Math.floor(totalDays / 24);
                const totalMinutes = Math.floor(totalHours * 60);

                 let nextBirthday = new Date(presentDate.getFullYear(), birthDate.getMonth(), birthDate.getDate());
            if (nextBirthday < presentDate) {
                nextBirthday.setFullYear(presentDate.getFullYear() + 1);
            }
            const daysToNextBirthday = Math.ceil((nextBirthday - presentDate) / (1000 * 60 * 60 * 24));

            // Check if today is birthday
            const isBirthday = presentDate.getDate() === birthDate.getDate() && today.getMonth() === birthDate.getMonth();
               

                document.querySelector('#days').textContent = ageDay;
                document.getElementById('months').textContent = ageMonth;
                document.getElementById('years').textContent = ageYear;
                document.getElementById('totalMonths').textContent = totalMonth;
                document.getElementById('totalWeeks').textContent = totalWeeks;
                document.getElementById('totalDays').textContent = totalDays;
                document.getElementById('totalHours').textContent = totalHours;
                document.getElementById('totalMinutes').textContent = totalMinutes;
                document.getElementById('nextBirthday').textContent = isBirthday ? 'Today! 🎉' : `${daysToNextBirthday} days`;







                
            }
            
        })

        
})
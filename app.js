function salary_tax_check_5(v){
    if(v!=''){
        var salary = parseFloat(v);
        document.getElementById('monthly_salary_5').innerHTML = salary.toLocaleString();
        var year_salary = salary*12;
        document.getElementById('yearly_salary_5').innerHTML = year_salary.toLocaleString();

        var yearly_tax = 0;
        if(year_salary<=600000) yearly_tax = 0;
        else if(year_salary<=1200000) yearly_tax = (year_salary-600000)*0.01;
        else if(year_salary<=2200000) yearly_tax = 6000 + (year_salary-1200000)*0.11;
        else if(year_salary<=3200000) yearly_tax = 116000 + (year_salary-2200000)*0.23;
        else if(year_salary<=4100000) yearly_tax = 346000 + (year_salary-3200000)*0.30;
        else yearly_tax = 616000 + (year_salary-4100000)*0.35;

        document.getElementById('yearly_tax_5').innerHTML = Math.round(yearly_tax).toLocaleString();
        var monthly_tax = yearly_tax/12;
        document.getElementById('monthly_tax_5').innerHTML = Math.round(monthly_tax).toLocaleString();
        document.getElementById('monthly_salary_tax_5').innerHTML = Math.round(salary-monthly_tax).toLocaleString();
        document.getElementById('yearly_salary_tax_5').innerHTML = Math.round(year_salary-yearly_tax).toLocaleString();
    } else {
        document.getElementById('monthly_salary_5').innerHTML = 0;
        document.getElementById('yearly_salary_5').innerHTML = 0;
        document.getElementById('yearly_tax_5').innerHTML = 0;
        document.getElementById('monthly_tax_5').innerHTML = 0;
        document.getElementById('monthly_salary_tax_5').innerHTML = 0;
        document.getElementById('yearly_salary_tax_5').innerHTML = 0;
    }
}
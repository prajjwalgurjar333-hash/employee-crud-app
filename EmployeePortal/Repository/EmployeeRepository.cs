using EmployeePortal.Data;
using EmployeePortal.Model;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Razor.Runtime.TagHelpers;
using Microsoft.EntityFrameworkCore;

namespace EmployeePortal.Repository
{
    public class EmployeeRepository
    {
        private readonly AppDbContext _context;
        public EmployeeRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<Employee>> GetAllEmployees()
        {
            return await _context.Employees.ToListAsync();
        }
        public async Task SaveEmployee(Employee employee)
        {
            await _context.Employees.AddAsync(employee);
             await  _context.SaveChangesAsync();
        }
        public async Task UpdateEmployee(int id, Employee employee)
        {
           var emp=await _context.Employees.FindAsync(id);
            if (emp == null)
            {
                throw new Exception("Employee Not Found");
            }
            emp.Name = employee.Name;
            emp.Email = employee.Email;
            emp.Mobile = employee.Mobile;
            emp.Salary = employee.Salary;
            emp.Age = emp.Age;
            emp.Status = employee.Status;

            _context.Employees.Update(emp);
           await  _context.SaveChangesAsync();

        }

        public async Task DeleteEmployee(int id)
        {
            var emp = _context.Employees.Find(id);
            if (emp == null)
            {
                throw new Exception("Employee Not Found");
            }
            _context.Employees.Remove(emp);
            await _context.SaveChangesAsync();
        }
    }
}

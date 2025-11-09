using EmployeePortal.Model;
using EmployeePortal.Repository;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace EmployeePortal.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EmployeesController : ControllerBase
    {
        private readonly EmployeeRepository employees;
        public EmployeesController(EmployeeRepository employeeRepository)
        {
            employees = employeeRepository;
        }

        [HttpGet]
        public async Task<ActionResult> GetAllEmployeeList()
        {
            var employeeList = await employees.GetAllEmployees();
            return Ok(employeeList);
        }

        [HttpPost]
        public async Task<ActionResult> SaveEmployeeDetails(Employee employee)
        {
            await employees.SaveEmployee(employee);
            return Ok(employee);
        }
        [HttpPut("{id}")]
        public async Task<ActionResult> UpdateEmployee(int id,Employee employee){
            await employees.UpdateEmployee(id,employee);
            return Ok(employee);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteEmployee(int id)
        {
            await employees.DeleteEmployee(id);
            return Ok();
        }

    }
}

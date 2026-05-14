using Microsoft.AspNetCore.Mvc;
using ParaForces.Models;

namespace ParaForces.Controllers
{
    public class HomeController : Controller
    {
        public IActionResult Index() => View();
        public IActionResult About() => View();
        public IActionResult Services() => View();
        public IActionResult Gallery() => View();
        public IActionResult Contact() => View();

        public IActionResult Management() => View();

        public IActionResult Certificates()
        {
            return View();
        }


        [HttpPost]
        public IActionResult Contact(ContactModel model)
        {
            if (ModelState.IsValid)
            {
                TempData["Success"] = "Your message has been sent. We'll get back to you shortly.";
                return RedirectToAction("Contact");
            }
            return View(model);
        }
    }
}

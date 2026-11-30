package com.cmpt276.jugglingclub.controllers;

import com.cmpt276.jugglingclub.roles.RoleService;

import jakarta.servlet.http.HttpSession;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

// Pages of the Synchro studio, served from templates/sim
//   /synchro -> templates/sim/synchro.html  (music + moments editor, "Edit")
//   /perform -> templates/sim/perform.html  (product try-out with music, "Demo")
// The 3D stage inside synchro uses the existing route /customsave?UID=new&embed=1 (savecontroller).
@Controller
public class SimPagesController {

    private final RoleService roleService;

    public SimPagesController(RoleService roleService) {
        this.roleService = roleService;
    }

    private boolean isLoggedIn(HttpSession session) {
        return roleService.isLoggedIn(session) && session.getAttribute("user") != null;
    }

    @GetMapping("/synchro")
    public String synchro(HttpSession session) {
        if (!isLoggedIn(session)) {
            return "redirect:/userlogin";
        }
        return "sim/synchro";
    }

    @GetMapping("/perform")
    public String perform(HttpSession session) {
        if (!isLoggedIn(session)) {
            return "redirect:/userlogin";
        }
        return "sim/perform";
    }
}

package com.cmpt276.jugglingclub.controllers;

import com.cmpt276.jugglingclub.models.user;
import com.cmpt276.jugglingclub.models.save;
import com.cmpt276.jugglingclub.models.savesRepository;
import com.cmpt276.jugglingclub.roles.RoleService;

import jakarta.servlet.http.HttpSession;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

@Controller
public class jugglinganimationController {

    @Autowired
    savesRepository saveREPO;
    private final RoleService roleService;

    public jugglinganimationController(RoleService roleService) {
        this.roleService = roleService;
    }

    @GetMapping("/jugglinganimation")
    public String animationGuide(Model model, HttpSession session) {
        if (!roleService.isLoggedIn(session)) {
            return "redirect:/userlogin";
        }
        model.addAttribute("animationFromSimulator", true);
        return "sim/jugglinganimation";
    }

    @PostMapping("/jugglinganimation")
    public String animation(@RequestParam String UID,
                            Model model,
                            HttpSession session) {
        if (!roleService.isLoggedIn(session)) {
            return "redirect:/home";
        }
        int id;
        try {
            id = Integer.parseInt(UID);
        } catch (NumberFormatException e) {
            return "redirect:/viewsavedprojects";
        }
        save currentsave = saveREPO.findByUid(id).orElse(null);
        user currentUser = (user) session.getAttribute("user");
        if (currentUser == null || currentsave == null
                || !currentUser.getName().equals(currentsave.getName())) {
            return "redirect:/viewsavedprojects";
        }
        if (currentsave.getBrightness() == null) {
            currentsave.setBrightness("1");
        }
        if (currentsave.getSaturation() == null) {
            currentsave.setSaturation("1");
        }
        if (currentsave.getEffect() == null) {
            currentsave.setEffect("none");
        }
        model.addAttribute("currentSave", currentsave);
        model.addAttribute("UID", id);
        return "sim/jugglinganimation";
    }
}

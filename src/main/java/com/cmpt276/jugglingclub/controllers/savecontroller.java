package com.cmpt276.jugglingclub.controllers;

import com.cmpt276.jugglingclub.dto.SavedProjectItem;
import com.cmpt276.jugglingclub.models.SynchroProject;
import com.cmpt276.jugglingclub.models.SynchroProjectRepository;
import com.cmpt276.jugglingclub.models.user;
import com.cmpt276.jugglingclub.models.usersRepository;
import com.cmpt276.jugglingclub.roles.Role;
import com.cmpt276.jugglingclub.roles.RoleService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

import com.cmpt276.jugglingclub.models.save;
import com.cmpt276.jugglingclub.models.savesRepository;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

@Controller
public class savecontroller {
    @Autowired
    savesRepository saveREPO;

    @Autowired
    SynchroProjectRepository synchroProjectRepository;

    @Autowired
    usersRepository userREPO;

    private final RoleService roleService;

    public savecontroller(RoleService roleService) {
        this.roleService = roleService;
    }

    @GetMapping("/customsave")
    public String loaddataGet(@RequestParam String UID, Model model, HttpSession session) {
        if (!roleService.isLoggedIn(session)) {
            return "redirect:/home";
        }
        user currentUser = (user) session.getAttribute("user");
        if (currentUser == null) {
            return "redirect:/home";
        }
        if ("new".equals(UID)) {
            save newProduct = new save(currentUser.getName(), "", "club", "#ff5733", "#ffffff",
                    "1", "1", "none");
            model.addAttribute("currentSave", newProduct);
            model.addAttribute("UID", "new");
            return "sim/view";
        }

        int id;
        try {
            id = Integer.parseInt(UID);
        } catch (NumberFormatException e) {
            return "redirect:/viewsavedprojects";
        }
        save currentsave = saveREPO.findByUid(id).orElse(null);
        if (currentsave == null || !currentUser.getName().equals(currentsave.getName())) {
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
        return "sim/view";
    }

    @PostMapping("/customsave")
    public String loaddataPost(@RequestParam String UID, Model model, HttpSession session) {
        return loaddataGet(UID, model, session);
    }

    @PostMapping("/2d-sim")
    public String editIn2D(@RequestParam String UID, Model model, HttpSession session) {
        if (!roleService.isLoggedIn(session)) {
            return "redirect:/home";
        }
        int id = Integer.parseInt(UID);
        save currentsave = saveREPO.findByUid(id).orElse(null);

        user currentUser = (user) session.getAttribute("user");
        if (currentUser == null || currentsave == null
                || !currentUser.getName().equals(currentsave.getName())) {
            return "redirect:/viewsavedprojects";
        }

        model.addAttribute("currentSave", currentsave);
        model.addAttribute("UID", id);

        return "2d-sim/2dsim";
    }

    @PostMapping("/savecustom")
    public String savedata(HttpSession session, Model model, @RequestParam String productType,
            @RequestParam String productColor,
            @RequestParam String bodyColor, @RequestParam String projectname, @RequestParam String brightness,
            @RequestParam String saturation, @RequestParam String effect, @RequestParam String UID,
            @RequestParam(name = "optionsJson", required = false) String optionsJson,
            HttpServletRequest request) {

        if (!roleService.isLoggedIn(session)) {
            return "redirect:/home";
        }
        user User = (user) session.getAttribute("user");
        if (User == null) {
            return "redirect:/home";
        }

        if (UID.equals("new")) {
            save object = new save(User.getName(), projectname, productType, productColor, bodyColor, brightness,
                    saturation, effect);
            if (optionsJson != null && !optionsJson.isBlank()) {
                object.setOptionsJson(optionsJson);
            }
            save savedObject = saveREPO.save(object);

            request.getSession(false).setAttribute("message", "Your design has been saved!");

            return "redirect:/customsave?UID=" + savedObject.getUid();
        }

        int id;
        try {
            id = Integer.parseInt(UID);
        } catch (NumberFormatException e) {
            return "redirect:/viewsavedprojects";
        }
        save existingSave = saveREPO.findByUid(id).orElse(null);

        if (existingSave != null && User.getName().equals(existingSave.getName())) {
            existingSave.setProjectname(projectname);
            existingSave.setProductType(productType);
            existingSave.setProductColor(productColor);
            existingSave.setBodyColor(bodyColor);
            existingSave.setBrightness(brightness);
            existingSave.setSaturation(saturation);
            existingSave.setEffect(effect);
            if (optionsJson != null && !optionsJson.isBlank()) {
                existingSave.setOptionsJson(optionsJson);
            }

            saveREPO.save(existingSave);
            request.getSession(false).setAttribute("message", "Your design has been updated!");
        } else {
            request.getSession(false).setAttribute("message", "Project not found to update!");
            return "redirect:/home";
        }

        return "redirect:/customsave?UID=" + UID;
    }

    @GetMapping("/viewsavedprojects")
    public String viewprojects(HttpSession session, Model model,
            @RequestParam(name = "sort", defaultValue = "newest") String sort) {
        if (!roleService.isLoggedIn(session)) {
            return "redirect:/home";
        }
        user User = (user) session.getAttribute("user");
        ArrayList<save> savelist = saveREPO.findAllByName(User.getName());
        List<SynchroProject> synchroProjects = synchroProjectRepository
                .findAllByOwnerUidOrderByCreatedAtDesc(User.getUid());

        List<SavedProjectItem> projectItems = new ArrayList<>();
        for (save product : savelist) {
            projectItems.add(SavedProjectItem.fromProduct(product, product.getCreatedAt()));
        }
        for (SynchroProject project : synchroProjects) {
            projectItems.add(SavedProjectItem.fromSynchro(project, User.getName()));
        }

        String selectedSort = normalizeSort(sort);
        sortProjectItems(projectItems, selectedSort);

        model.addAttribute("projects", savelist);
        model.addAttribute("projectItems", projectItems);
        model.addAttribute("selectedSort", selectedSort);
        model.addAttribute("theme", User.getTheme());

        return "saves/savedproject";
    }

    private String normalizeSort(String sort) {
        return switch (sort) {
            case "oldest", "productFirst", "synchroFirst" -> sort;
            default -> "newest";
        };
    }

    private void sortProjectItems(List<SavedProjectItem> projectItems, String sort) {
        Comparator<SavedProjectItem> byName = Comparator.comparing(
                SavedProjectItem::getProjectName,
                Comparator.nullsLast(String.CASE_INSENSITIVE_ORDER));
        Comparator<SavedProjectItem> byId = Comparator.comparingLong(SavedProjectItem::getId);
        Comparator<SavedProjectItem> oldestFirst = Comparator.comparing(
                SavedProjectItem::getCreatedAt,
                Comparator.nullsLast(Comparator.naturalOrder()));
        Comparator<SavedProjectItem> newestFirst = Comparator.comparing(
                SavedProjectItem::getCreatedAt,
                Comparator.nullsLast(Comparator.reverseOrder()));
        Comparator<SavedProjectItem> productFirst = Comparator.comparingInt(
                item -> item.isProduct() ? 0 : 1);
        Comparator<SavedProjectItem> synchroFirst = Comparator.comparingInt(
                item -> item.isSynchro() ? 0 : 1);

        Comparator<SavedProjectItem> order = switch (sort) {
            case "oldest" -> oldestFirst.thenComparing(byName).thenComparing(byId);
            case "productFirst" -> productFirst.thenComparing(byName).thenComparing(byId);
            case "synchroFirst" -> synchroFirst.thenComparing(byName).thenComparing(byId);
            default -> newestFirst.thenComparing(byName).thenComparing(byId);
        };
        projectItems.sort(order);
    }

    @PostMapping("/deleteproject")
    public String deleteprojects(HttpSession session, HttpServletRequest request, @RequestParam String UID) {
        if (!roleService.isLoggedIn(session)) {
            return "redirect:/home";
        }
        user currentUser = (user) session.getAttribute("user");
        if (currentUser == null) {
            return "redirect:/home";
        }
        int id;
        try {
            id = Integer.parseInt(UID);
        } catch (NumberFormatException e) {
            return "redirect:/viewsavedprojects";
        }
        save project = saveREPO.findById(id).orElse(null);
        if (project != null && currentUser.getName().equals(project.getName())) {
            saveREPO.delete(project);
            request.getSession(false).setAttribute("message", "save deleted successfully");
            return "redirect:/viewsavedprojects";
        }

        request.getSession(false).setAttribute("message", "project not found");
        return "redirect:/home";
    }

    @GetMapping("/viewallsaves")
    public String viewallsaves(Model model, HttpSession session) {
        if (!roleService.isAdmin(session)) {
            return "redirect:/home";
        }
        ArrayList<save> savelist = saveREPO.findAll();
        List<SynchroProject> synchroProjects = synchroProjectRepository.findAll();
        List<SavedProjectItem> projectItems = new ArrayList<>();
        for (save product : savelist) {
            projectItems.add(SavedProjectItem.fromProduct(product, product.getCreatedAt()));
        }
        for (SynchroProject project : synchroProjects) {
            String ownerName = userREPO.findById(project.getOwnerUid())
                    .map(user::getName).orElse("Unknown user");
            projectItems.add(SavedProjectItem.fromSynchro(project, ownerName));
        }

        model.addAttribute("projects", savelist);
        model.addAttribute("projectItems", projectItems);
        user currentUser = (user) session.getAttribute("user");
        model.addAttribute("theme", currentUser.getTheme());

        return "saves/adminsavedproject";
    }

    @PostMapping("/viewproject")
    public String viewproject(@RequestParam String UID, Model model, HttpSession session) {
        return viewAdminProduct(UID, model, session, "sim/adminview");
    }

    @GetMapping("/admin/projects/view-2d")
    public String viewAdminProduct2D(@RequestParam String UID, Model model, HttpSession session) {
        return viewAdminProduct(UID, model, session, "2d-sim/adminview");
    }

    private String viewAdminProduct(String UID, Model model, HttpSession session, String template) {
        if (!roleService.isAdmin(session)) {
            return "redirect:/home";
        }
        int id;
        try {
            id = Integer.parseInt(UID);
        } catch (NumberFormatException e) {
            return "redirect:/viewallsaves";
        }
        save currentsave = saveREPO.findByUid(id).orElse(null);
        if (currentsave == null) {
            return "redirect:/viewallsaves";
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
        model.addAttribute("UID", UID);
        model.addAttribute("adminReadOnly", true);
        model.addAttribute("canDeleteProject", roleService.getRole(session) == Role.SUPER_ADMIN);
        return template;
    }

    @PostMapping("/admin/projects/delete")
    public String deleteAdminProduct(@RequestParam String UID, HttpSession session) {
        if (roleService.getRole(session) != Role.SUPER_ADMIN) {
            return roleService.isAdmin(session) ? "redirect:/viewallsaves" : "redirect:/home";
        }
        int id;
        try {
            id = Integer.parseInt(UID);
        } catch (NumberFormatException e) {
            return "redirect:/viewallsaves";
        }
        save project = saveREPO.findById(id).orElse(null);
        if (project == null) {
            session.setAttribute("message", "Project not found");
            return "redirect:/viewallsaves";
        }
        saveREPO.delete(project);
        session.setAttribute("message", "Project deleted successfully");
        return "redirect:/viewallsaves";
    }

    @PostMapping("/admin/projects/delete-synchro")
    public String deleteAdminSynchroProject(@RequestParam String UID, HttpSession session) {
        if (roleService.getRole(session) != Role.SUPER_ADMIN) {
            return roleService.isAdmin(session) ? "redirect:/viewallsaves" : "redirect:/home";
        }
        long id;
        try {
            id = Long.parseLong(UID);
        } catch (NumberFormatException e) {
            return "redirect:/viewallsaves";
        }
        SynchroProject project = synchroProjectRepository.findById(id).orElse(null);
        if (project == null) {
            session.setAttribute("message", "Synchro project not found");
            return "redirect:/viewallsaves";
        }
        synchroProjectRepository.delete(project);
        session.setAttribute("message", "Synchro project deleted successfully");
        return "redirect:/viewallsaves";
    }
}

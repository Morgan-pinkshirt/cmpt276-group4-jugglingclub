package com.cmpt276.jugglingclub;

import org.hamcrest.Matchers;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;

import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;

import static org.mockito.Mockito.when;
import static org.mockito.ArgumentMatchers.any;
import static org.hamcrest.Matchers.allOf;
import static org.hamcrest.Matchers.hasItem;
import static org.hamcrest.Matchers.hasProperty;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.redirectedUrl;

import org.springframework.mock.web.MockHttpSession;

import java.util.ArrayList;
import java.util.Optional;

import com.cmpt276.jugglingclub.models.save;
import com.cmpt276.jugglingclub.models.savesRepository;
import com.cmpt276.jugglingclub.models.user;
import com.cmpt276.jugglingclub.roles.Role;

@SpringBootTest
@AutoConfigureMockMvc(addFilters = false)


public class jugglinganimationControllerTest {
    
    public static final MediaType APPLICATION_JSON = MediaType.APPLICATION_JSON;

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private savesRepository savesRepository;

    @Test 
    void TestjugglinganimationController() throws Exception{
        user u1 = new user("billy", "bob");
        MockHttpSession session = new MockHttpSession();
        session.setAttribute("user", u1);

        save s1 = new save("name", "projectname", "ball", "#9f1ad3", "#ffffff",
                "1", "1", "none");

        u1.setUid(1);
        s1.setUid(1);

        when(savesRepository.findByUid(1)).thenReturn(Optional.of(s1));
        when(savesRepository.findByUid(2)).thenReturn(Optional.empty());

        mockMvc.perform(MockMvcRequestBuilders.post("/jugglinganimation")
                .param("UID", "1")
                .session(session))
                .andExpect(MockMvcResultMatchers.view().name("/sim/jugglinganimation.html"))
                .andExpect(MockMvcResultMatchers.model().attribute("currentSave", s1))
                .andExpect(MockMvcResultMatchers.model().attribute("UID", 1));

        mockMvc.perform(MockMvcRequestBuilders.post("/jugglinganimation")
                .param("UID", "1"))
                .andExpect(redirectedUrl("/home"));

    }
}

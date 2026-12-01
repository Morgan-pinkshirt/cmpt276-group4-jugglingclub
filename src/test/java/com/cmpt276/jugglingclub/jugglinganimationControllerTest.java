package com.cmpt276.jugglingclub;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;
import org.springframework.mock.web.MockHttpSession;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.redirectedUrl;

import java.util.Optional;

import com.cmpt276.jugglingclub.models.save;
import com.cmpt276.jugglingclub.models.savesRepository;
import com.cmpt276.jugglingclub.models.user;

@SpringBootTest
@AutoConfigureMockMvc(addFilters = false)
public class jugglinganimationControllerTest {

    public static final MediaType APPLICATION_JSON = MediaType.APPLICATION_JSON;

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private savesRepository savesRepository;

    @Test
    void TestjugglinganimationController() throws Exception {
        user u1 = new user("billy", "bob");
        MockHttpSession session = new MockHttpSession();
        session.setAttribute("user", u1);

        save s1 = new save("billy", "projectname", "ball", "#9f1ad3", "#ffffff",
                "1", "1", "none");

        u1.setUid(1);
        s1.setUid(1);

        when(savesRepository.findByUid(1)).thenReturn(Optional.of(s1));
        when(savesRepository.findByUid(2)).thenReturn(Optional.empty());

        mockMvc.perform(MockMvcRequestBuilders.post("/jugglinganimation")
                .param("UID", "1")
                .session(session))
                .andExpect(MockMvcResultMatchers.view().name("sim/jugglinganimation"))
                .andExpect(MockMvcResultMatchers.model().attribute("currentSave", s1))
                .andExpect(MockMvcResultMatchers.model().attribute("UID", 1));

        mockMvc.perform(MockMvcRequestBuilders.post("/jugglinganimation")
                .param("UID", "1"))
                .andExpect(redirectedUrl("/home"));
    }
}

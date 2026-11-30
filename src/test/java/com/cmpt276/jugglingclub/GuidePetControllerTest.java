package com.cmpt276.jugglingclub;

import com.cmpt276.jugglingclub.controllers.GuidePetController;
import com.cmpt276.jugglingclub.models.user;
import com.cmpt276.jugglingclub.models.usersRepository;
import com.cmpt276.jugglingclub.roles.Role;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpSession;

import java.util.Map;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class GuidePetControllerTest {

    @Mock
    private usersRepository userRepository;

    @InjectMocks
    private GuidePetController controller;

    @Test
    void testGuestStatus() {
        MockHttpServletRequest request = new MockHttpServletRequest();

        ResponseEntity<Map<String, Object>> result =
                controller.getStatus(request);

        assertEquals(HttpStatus.OK, result.getStatusCode());
        assertNotNull(result.getBody());
        assertEquals("GUEST", result.getBody().get("role"));
        assertEquals("light", result.getBody().get("theme"));
        assertEquals(true, result.getBody().get("enabled"));
        assertEquals(false, result.getBody().get("onboardingPending"));

        verifyNoInteractions(userRepository);
    }

    @Test
    void testMemberStatus() {
        user member = new user("billy", "password");
        member.setUid(1);
        member.setRole(Role.MEMBER);
        member.setTheme("purple");
        member.setGuideOnboardingPending(true);

        MockHttpSession session = new MockHttpSession();
        session.setAttribute("user", member);

        MockHttpServletRequest request = new MockHttpServletRequest();
        request.setSession(session);

        when(userRepository.findById(1))
                .thenReturn(Optional.of(member));

        ResponseEntity<Map<String, Object>> result =
                controller.getStatus(request);

        assertEquals(HttpStatus.OK, result.getStatusCode());
        assertNotNull(result.getBody());
        assertEquals("MEMBER", result.getBody().get("role"));
        assertEquals("purple", result.getBody().get("theme"));
        assertEquals(true, result.getBody().get("enabled"));
        assertEquals(true, result.getBody().get("onboardingPending"));

        verify(userRepository).findById(1);
    }

    @Test
    void testCompleteOnboarding() {
        user member = new user("billy", "password");
        member.setUid(1);
        member.setRole(Role.MEMBER);
        member.setGuideOnboardingPending(true);

        MockHttpSession session = new MockHttpSession();
        session.setAttribute("user", member);

        MockHttpServletRequest request = new MockHttpServletRequest();
        request.setSession(session);

        when(userRepository.findById(1))
                .thenReturn(Optional.of(member));

        when(userRepository.save(member))
                .thenReturn(member);

        ResponseEntity<Map<String, Object>> result =
                controller.completeOnboarding(
                        request,
                        Map.of("result", "completed")
                );

        assertEquals(HttpStatus.OK, result.getStatusCode());
        assertNotNull(result.getBody());
        assertEquals(true, result.getBody().get("success"));
        assertEquals(false, result.getBody().get("onboardingPending"));
        assertFalse(member.isGuideOnboardingPending());
        assertEquals(member, session.getAttribute("user"));

        verify(userRepository).save(member);
    }

    @Test
    void testCompleteOnboardingWithoutLogin() {
        MockHttpServletRequest request = new MockHttpServletRequest();

        ResponseEntity<Map<String, Object>> result =
                controller.completeOnboarding(
                        request,
                        Map.of("result", "completed")
                );

        assertEquals(HttpStatus.UNAUTHORIZED, result.getStatusCode());
        assertNotNull(result.getBody());
        assertEquals(false, result.getBody().get("success"));

        verifyNoInteractions(userRepository);
    }
}
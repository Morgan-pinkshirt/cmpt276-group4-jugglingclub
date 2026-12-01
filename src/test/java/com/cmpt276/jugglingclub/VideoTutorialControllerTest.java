package com.cmpt276.jugglingclub;

import com.cmpt276.jugglingclub.controllers.VideoTutorialController;
import com.cmpt276.jugglingclub.models.user;
import com.cmpt276.jugglingclub.models.usersRepository;
import com.cmpt276.jugglingclub.roles.Role;
import com.cmpt276.jugglingclub.services.VideoTutorialService;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.ui.ExtendedModelMap;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class VideoTutorialControllerTest {

    @Mock
    private VideoTutorialService videoService;

    @Mock
    private usersRepository userRepository;

    @InjectMocks
    private VideoTutorialController controller;

    private MockHttpServletRequest request;
    private user member;

    @BeforeEach
    void setUp() {
        member = new user("billy", "password");
        member.setUid(1);
        member.setRole(Role.MEMBER);

        request = new MockHttpServletRequest();
        request.getSession().setAttribute("user", member);

        when(userRepository.findById(1))
                .thenReturn(Optional.of(member));
    }

    @Test
    void testMemberCanViewTutorials() {
        String result = controller.viewTutorials(
                request, new ExtendedModelMap());

        assertEquals("tutorials/videos", result);
    }

    @Test
    void testMemberCannotManageTutorials() {
        when(videoService.canUpload(member)).thenReturn(false);

        ResponseStatusException exception = assertThrows(
                ResponseStatusException.class,
                () -> controller.manageTutorials(
                        request, new ExtendedModelMap()));

        assertEquals(HttpStatus.FORBIDDEN, exception.getStatusCode());
    }
}
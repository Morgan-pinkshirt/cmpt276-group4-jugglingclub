package com.cmpt276.jugglingclub;

import com.cmpt276.jugglingclub.models.VideoTutorial;
import com.cmpt276.jugglingclub.models.VideoTutorialRepository;
import com.cmpt276.jugglingclub.models.user;
import com.cmpt276.jugglingclub.roles.Role;
import com.cmpt276.jugglingclub.services.VideoTutorialService;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.web.server.ResponseStatusException;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class VideoTutorialServiceTest {

    @Mock
    private VideoTutorialRepository videoRepository;

    @InjectMocks
    private VideoTutorialService service;

    private user createUser(Role role) {
        user currentUser = new user("billy", "password");
        currentUser.setUid(1);
        currentUser.setRole(role);
        return currentUser;
    }

    @Test
    void testUploadVideo() {
        user admin = createUser(Role.ADMIN);

        byte[] data = {
                0, 0, 0, 16, 'f', 't', 'y', 'p',
                'i', 's', 'o', 'm', 0, 0, 0, 0,
                0, 0, 0, 9, 'm', 'o', 'o', 'v', 0,
                0, 0, 0, 9, 'm', 'd', 'a', 't', 0
        };

        MockMultipartFile file = new MockMultipartFile(
                "file", "test.mp4", "video/mp4", data);

        VideoTutorial video = new VideoTutorial();
        video.setId(1L);

        when(videoRepository.save(any(VideoTutorial.class)))
                .thenReturn(video);

        assertEquals(1L,
                service.uploadVideo(admin, "Tutorial", "", file));

        verify(videoRepository).save(any(VideoTutorial.class));
    }

    @Test
    void testInvalidFile() {
        user admin = createUser(Role.ADMIN);

        MockMultipartFile file = new MockMultipartFile(
                "file", "test.txt", "text/plain", new byte[]{1});

        ResponseStatusException exception = assertThrows(
                ResponseStatusException.class,
                () -> service.uploadVideo(admin, "Tutorial", "", file));

        assertEquals(HttpStatus.UNSUPPORTED_MEDIA_TYPE,
                exception.getStatusCode());
    }

    @Test
    void testDeleteVideo() {
        user superAdmin = createUser(Role.SUPER_ADMIN);

        when(videoRepository.existsById(1L)).thenReturn(true);

        service.deleteVideo(superAdmin, 1L);

        verify(videoRepository).deleteById(1L);
    }

    @Test
    void testUnauthorizedDelete() {
        user admin = createUser(Role.ADMIN);

        ResponseStatusException exception = assertThrows(
                ResponseStatusException.class,
                () -> service.deleteVideo(admin, 1L));

        assertEquals(HttpStatus.FORBIDDEN,
                exception.getStatusCode());

        verify(videoRepository, never()).deleteById(anyLong());
    }
}
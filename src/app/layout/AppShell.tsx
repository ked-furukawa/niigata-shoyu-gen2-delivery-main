import { useState, useEffect } from 'react';
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  Divider,
  useTheme,
  useMediaQuery,
  AppBar,
  IconButton,
  Menu,
  MenuItem,
  Alert,
  Snackbar,
  Badge,
  BottomNavigation,
  BottomNavigationAction,
  Paper,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import LogoutIcon from '@mui/icons-material/Logout';
import { Link, useLocation, Outlet, useNavigate } from 'react-router';
import { useAuth } from '@shared/auth';
import logoSvg from '@assets/logo.png';
import { APP_TITLE } from '@config/constants';
import { 
  getSidebarNavigationItems, 
  getBottomNavigationItems, 
  isNavigationItemActive, 
  type NavigationItemType 
} from '@config/navigationConfig';

const DRAWER_WIDTH = 240;

export const AppShell = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [drawerOpen, setDrawerOpen] = useState(!isMobile);
  const [userMenuAnchor, setUserMenuAnchor] = useState<null | HTMLElement>(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' as 'success' | 'error' | 'info' });
  const [bottomNavValue, setBottomNavValue] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();
  
  // 認証コンテキストから情報を取得
  const { userInfo, logout, error: authError } = useAuth();

  // ボトムナビゲーション用のアイテムを取得
  const bottomNavigationItems = getBottomNavigationItems();

  useEffect(() => {
    setDrawerOpen(!isMobile);
  }, [isMobile]);

  // 現在のパスに基づいてボトムナビゲーションの選択状態を更新
  useEffect(() => {
    const currentIndex = bottomNavigationItems.findIndex(item => 
      isNavigationItemActive(item, location.pathname)
    );
    if (currentIndex !== -1) {
      setBottomNavValue(currentIndex);
    }
  }, [location.pathname, bottomNavigationItems]);

  // 認証エラーがある場合はスナックバーで表示
  useEffect(() => {
    if (authError) {
      setSnackbar({ open: true, message: authError, severity: 'error' });
    }
  }, [authError]);

  const handleToggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };

  const handleCloseDrawer = () => {
    if (isMobile) {
      setDrawerOpen(false);
    }
  };

  const handleUserMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setUserMenuAnchor(event.currentTarget);
  };

  const handleUserMenuClose = () => {
    setUserMenuAnchor(null);
  };

  const handleLogout = async () => {
    try {
      await logout();
      setSnackbar({ open: true, message: 'ログアウトしました', severity: 'success' });
      navigate('/');
    } catch (error) {
      setSnackbar({ 
        open: true, 
        message: `ログアウトに失敗しました: ${error instanceof Error ? error.message : String(error)}`, 
        severity: 'error' 
      });
    }
    handleUserMenuClose();
  };

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleBottomNavigationChange = (_: React.SyntheticEvent, newValue: number) => {
    setBottomNavValue(newValue);
    const selectedItem = bottomNavigationItems[newValue];
    if (selectedItem && !selectedItem.disabled) {
      navigate(selectedItem.path);
    }
  };

  const renderNavigationItem = (item: NavigationItemType) => {
    const IconComponent = item.icon;
    const isActive = isNavigationItemActive(item, location.pathname);

    return (
      <ListItem key={item.id} disablePadding>
        <ListItemButton
          component={Link}
          to={item.path}
          onClick={handleCloseDrawer}
          selected={isActive}
          disabled={item.disabled}
          aria-current={isActive ? 'page' : undefined}
          aria-label={item.label}
        >
          <ListItemIcon>
            {item.badge ? (
              <Badge 
                badgeContent={item.badge.count} 
                color={item.badge.color}
                aria-label={`${item.label} - ${item.badge.count}件の通知`}
              >
                <IconComponent />
              </Badge>
            ) : (
              <IconComponent />
            )}
          </ListItemIcon>
          <ListItemText primary={item.label} />
        </ListItemButton>
      </ListItem>
    );
  };

  const renderNavigationItems = (items: NavigationItemType[]) => {
    return items.map((item) => {
      if (item.children && item.children.length > 0) {
        // 子要素がある場合の処理（将来的な拡張用）
        return (
          <Box key={item.id}>
            {renderNavigationItem(item)}
            <List sx={{ pl: 2 }}>
              {renderNavigationItems(item.children)}
            </List>
          </Box>
        );
      }
      return renderNavigationItem(item);
    });
  };

  const drawerContent = (
    <Box role="navigation" aria-label="メインナビゲーション">
      <Toolbar>
        <Typography variant="h6" noWrap>
          ナビゲーション
        </Typography>
      </Toolbar>
      <Divider />
      <List>
        {renderNavigationItems(getSidebarNavigationItems())}
      </List>
    </Box>
  );

  return (
    <Box display="flex">
      {/* アプリヘッダー */}
      <AppBar
        position="fixed"
        sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            onClick={handleToggleDrawer}
            edge="start"
            sx={{ mr: 2 }}
            aria-label={drawerOpen ? "メニューを閉じる" : "メニューを開く"}
            aria-expanded={drawerOpen}
            aria-controls="navigation-drawer"
          >
            <MenuIcon />
          </IconButton>
          <Link 
            to="/"
            style={{
              textDecoration: 'none',
              color: 'inherit',
              display: 'flex',
              alignItems: 'center',
              flexGrow: 1,
            }}
          >
            <Box
              component="img"
              src={logoSvg}
              sx={{ height: 24, mr: 1 }}
            />
            <Typography variant="h6" noWrap>
              {APP_TITLE}
            </Typography>
          </Link>

          {/* ユーザーメニュー */}
          {userInfo.isAuthenticated && (
            <Box>
              <IconButton
                onClick={handleUserMenuOpen}
                color="inherit"
              >
                  <AccountCircleIcon />
              </IconButton>
              <Menu
                anchorEl={userMenuAnchor}
                open={Boolean(userMenuAnchor)}
                onClose={handleUserMenuClose}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
              >
                <MenuItem disabled>
                  <Typography variant="body2" color="text.secondary">
                    {userInfo.username}
                  </Typography>
                </MenuItem>
                <Divider />
                <MenuItem onClick={handleLogout}>
                  <ListItemIcon>
                    <LogoutIcon fontSize="small" />
                  </ListItemIcon>
                  <ListItemText primary="ログアウト" />
                </MenuItem>
              </Menu>
            </Box>
          )}
        </Toolbar>
      </AppBar>
      
      {/* ナビゲーションドロワー */}
      <Box
        component="nav"
        sx={{ 
          width: { md: !isMobile && drawerOpen ? DRAWER_WIDTH : 0 }, 
          flexShrink: { md: 0 } 
        }}
      >
        {/* モバイル用ドロワー */}
        <Drawer
          variant="temporary"
          open={isMobile && drawerOpen}
          onClose={handleToggleDrawer}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { 
              width: DRAWER_WIDTH,
              boxSizing: 'border-box',
            },
          }}
          slotProps={{
            paper: {
              id: 'navigation-drawer',
            },
          }}
        >
          {drawerContent}
        </Drawer>
        
        {/* デスクトップ用ドロワー */}
        <Drawer
          variant="persistent"
          open={!isMobile && drawerOpen}
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': { 
              width: DRAWER_WIDTH,
              boxSizing: 'border-box',
            },
          }}
          slotProps={{
            paper: {
              id: isMobile ? undefined : 'navigation-drawer',
            },
          }}
        >
          {drawerContent}
        </Drawer>
      </Box>

      {/* メインコンテンツ */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { 
            md: !isMobile && drawerOpen ? `calc(100% - ${DRAWER_WIDTH}px)` : '100%' 
          },
          pb: bottomNavigationItems.length > 0 ? { xs: 10, md: 0 } : 0, // ボトムナビがある場合の下部余白
        }}
      >
        <Toolbar 
          sx={{ 
            mb: 3, // AppBarの下部余白
          }}
        />
        <Outlet />
      </Box>

      {/* ボトムナビゲーション */}
      {bottomNavigationItems.length > 0 && (
        <Paper 
          sx={{ 
            position: 'fixed', 
            bottom: 0, 
            left: 0, 
            right: 0, 
            display: { xs: 'block', md: 'none' }, // モバイルのみ表示
            zIndex: (theme) => theme.zIndex.appBar 
          }} 
          elevation={3}
        >
          <BottomNavigation
            value={bottomNavValue}
            onChange={handleBottomNavigationChange}
            showLabels
          >
            {bottomNavigationItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <BottomNavigationAction
                  key={item.id}
                  label={item.label}
                  disabled={item.disabled}
                  icon={
                    item.badge ? (
                      <Badge 
                        badgeContent={item.badge.count} 
                        color={item.badge.color}
                        aria-label={`${item.label} - ${item.badge.count}件の通知`}
                      >
                        <IconComponent />
                      </Badge>
                    ) : (
                      <IconComponent />
                    )
                  }
                />
              );
            })}
          </BottomNavigation>
        </Paper>
      )}

      {/* スナックバー（通知） */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
      >
        <Alert 
          onClose={handleSnackbarClose} 
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}; 